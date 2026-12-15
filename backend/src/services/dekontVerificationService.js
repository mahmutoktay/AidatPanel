import { prisma } from "../config/db.js";
import { logger } from "../config/logger.js";
import {
  DEKONT_AUTO_APPLY_PAYMENT,
  DEKONT_OCR_MIN_CONFIDENCE,
  DEKONT_PIPELINE_MAX_RETRIES,
} from "../config/dekont.js";
import { notifyDekontStatus } from "./dekontNotificationService.js";
import { readDekontFileBuffer } from "./dekontStorageService.js";
import { validateDekontUploadFile } from "./fileValidationService.js";
import { extractDekontTextForPipeline } from "./dekontOcrRunner.js";
import { evaluateDekontBusinessRules } from "./dekontBusinessRulesService.js";
import { applyDekontPayment } from "./dekontPaymentService.js";
import { enqueueDekontPipeline } from "./dekontPipelineQueue.js";
import { maybeAutoFillCollectionIbanLabel } from "./collectionIbanLabelService.js";
import { dekontLog, dekontLogError } from "../utils/dekontDebug.js";
import { resolveEffectiveBuildingConfig } from "./buildingConfigService.js";
import { normalizeIban } from "../utils/iban.js";

/** OCR öncesi event loop'a nefes — eşzamanlı HTTP istekleri işlenebilsin */
function yieldEventLoop() {
  return new Promise((resolve) => setImmediate(resolve));
}

async function tryAutoApplyPayment(dekontId, managerId) {
  if (!DEKONT_AUTO_APPLY_PAYMENT || !managerId) {
    return false;
  }

  const dekont = await prisma.dekont.findUnique({
    where: { id: dekontId },
    select: { id: true, status: true, dueId: true },
  });

  if (!dekont || dekont.status !== "MATCHED" || !dekont.dueId) {
    return false;
  }

  try {
    await applyDekontPayment({
      dekontId,
      managerId,
      dueId: dekont.dueId,
    });
    logger.info({ type: "dekont_auto_payment", dekontId, result: "applied" });
    return true;
  } catch (err) {
    logger.error({ type: "dekont_auto_payment_failed", dekontId, err: err?.message });
    return false;
  }
}

/** Thrown when the dekont left the expected status (e.g. a manager rejected it). */
class PipelineSupersededError extends Error {}

const PIPELINE_ACTIVE_STATUSES = ["EXTRACTING", "PARSED", "PARSE_LOW_CONFIDENCE"];

/**
 * Compare-and-set status write for the pipeline. A manager may reject (or
 * approve) while OCR runs; the pipeline must never overwrite that decision
 * or auto-apply a payment afterwards. [ARC-26]
 */
async function transitionDekont(dekontId, fromStatuses, data) {
  const { count } = await prisma.dekont.updateMany({
    where: { id: dekontId, status: { in: fromStatuses } },
    data,
  });
  if (count === 0) throw new PipelineSupersededError();
}

/**
 * Ücretsiz OCR pipeline: fileValidation → OCR (pdf-parse / Tesseract) → iş kuralları.
 * Claude Vision kullanılmaz.
 *
 * @param {string} dekontId
 * @param {number} [attempt]
 * @param {{ skipUploadValidation?: boolean }} [options] — upload'ta zaten doğrulandıysa true
 */
export async function runVerificationPipeline(dekontId, attempt = 1, options = {}) {
  const { skipUploadValidation = false } = options;
  dekontLog("pipeline.start", { dekontId, attempt, skipUploadValidation });
  const dekont = await prisma.dekont.findUnique({
    where: { id: dekontId },
    include: { building: true, due: true },
  });

  const mayRun =
    dekont &&
    (dekont.status === "RECEIVED" ||
      (dekont.status === "EXTRACT_FAILED" && attempt > 1));

  if (!mayRun) {
    dekontLog("pipeline.skip", {
      dekontId,
      status: dekont?.status ?? "missing",
    });
    return;
  }

  try {
    await transitionDekont(dekontId, [dekont.status], { status: "EXTRACTING" });
  } catch (err) {
    if (err instanceof PipelineSupersededError) return;
    throw err;
  }
  dekontLog("pipeline.extracting", { dekontId, attempt });

  try {
    if (!skipUploadValidation) {
      const buffer = await readDekontFileBuffer(dekont.storedPath);
      const fileCheck = await validateDekontUploadFile(buffer, {
        mimetype: dekont.mimeType,
        size: dekont.sizeBytes,
      });
      if (!fileCheck.ok) {
        await transitionDekont(dekontId, ["EXTRACTING"], {
          status: "REJECTED",
          parseError: fileCheck.message,
        });
        await notifyDekontStatus(dekontId);
        return;
      }
    }

    await yieldEventLoop();
    const ocr = await extractDekontTextForPipeline(
      dekont.storedPath,
      dekont.mimeType
    );
    dekontLog("pipeline.ocr-done", {
      dekontId,
      profile: ocr.profile,
      confidence: ocr.confidence,
      textLen: ocr.rawText?.length ?? 0,
    });

    const parsedStatus =
      ocr.confidence < DEKONT_OCR_MIN_CONFIDENCE
        ? "PARSE_LOW_CONFIDENCE"
        : "PARSED";
    await transitionDekont(dekontId, ["EXTRACTING"], {
      status: parsedStatus,
      rawText: ocr.rawText || null,
      parsedJson: ocr.parsed ?? null,
      parserProfile: ocr.profile ?? null,
      referenceNumber: ocr.parsed?.referenceNumber ?? null,
      receiverIban: ocr.parsed?.receiverIban ?? null,
      parsedAmount: ocr.parsed?.amount ?? null,
      transactionDate: ocr.parsed?.transactionDate
        ? new Date(ocr.parsed.transactionDate)
        : null,
    });

    const rules = await evaluateDekontBusinessRules(dekontId, ocr.parsed);

    await transitionDekont(dekontId, [parsedStatus], {
      status: rules.suggestedStatus,
      recipientVerified: rules.recipientOk ?? null,
      verificationJson: { rules, pipelineAttempt: attempt },
    });

    if (rules.recipientOk === true) {
      try {
        const effective = await resolveEffectiveBuildingConfig(dekont.building);
        const matchedIban = normalizeIban(effective.effectiveCollectionIban);
        if (matchedIban) {
          await maybeAutoFillCollectionIbanLabel({
            managerId: dekont.building.managerId,
            collectionIban: matchedIban,
          });
        }
      } catch (labelErr) {
        logger.error({
          type: "collection_iban_label_auto_fill_failed",
          dekontId,
          err: labelErr?.message,
        });
      }
    }

    const autoApplied = await tryAutoApplyPayment(
      dekontId,
      dekont.building.managerId
    );
    if (!autoApplied) {
      await notifyDekontStatus(dekontId);
    }
  } catch (err) {
    if (err instanceof PipelineSupersededError) {
      dekontLog("pipeline.superseded", { dekontId, attempt });
      return;
    }
    if (attempt < DEKONT_PIPELINE_MAX_RETRIES) {
      const { count } = await prisma.dekont.updateMany({
        where: { id: dekontId, status: { in: PIPELINE_ACTIVE_STATUSES } },
        data: {
          status: "RECEIVED",
          parseError: `retry ${attempt}: ${err.message || String(err)}`,
        },
      });
      if (count === 0) return;
      enqueueDekontPipeline(
        () => runVerificationPipeline(dekontId, attempt + 1, { skipUploadValidation: true }),
        { label: `retry-${dekontId}-${attempt + 1}` }
      );
      return;
    }

    const { count } = await prisma.dekont.updateMany({
      where: { id: dekontId, status: { in: PIPELINE_ACTIVE_STATUSES } },
      data: {
        status: "EXTRACT_FAILED",
        parseError: err.message || String(err),
        verificationJson: { pipelineAttempt: attempt },
      },
    });
    if (count > 0) await notifyDekontStatus(dekontId);
  }
}

/**
 * Süreç yeniden başladığında bellek içi kuyruk boştur; yarım kalmış dekontlar
 * (RECEIVED veya pipeline'ın ara durumları) bu yüzden takılı kalır. Açılışta
 * bunları RECEIVED'a çekip yeniden kuyruğa alır. Yalnızca açılışta çağrılmalı:
 * çalışan bir pipeline'ı bölmemek için başka zamanda kullanma. [ARC-15]
 *
 * @returns {Promise<number>} kuyruğa alınan dekont sayısı
 */
export async function recoverStuckDekontPipelines() {
  await prisma.dekont.updateMany({
    where: { status: { in: PIPELINE_ACTIVE_STATUSES } },
    data: { status: "RECEIVED", parseError: "Sunucu yeniden başlatıldı; yeniden işleniyor." },
  });

  const stuck = await prisma.dekont.findMany({
    where: { status: "RECEIVED" },
    select: { id: true },
    orderBy: { createdAt: "asc" },
  });

  for (const { id } of stuck) {
    enqueueDekontPipeline(
      () => runVerificationPipeline(id, 1, { skipUploadValidation: true }),
      { label: `recover-${id}` }
    );
  }
  if (stuck.length > 0) {
    logger.info({ type: "dekont_pipeline_recovered", count: stuck.length });
  }
  return stuck.length;
}
