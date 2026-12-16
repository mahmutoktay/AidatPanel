/**
 * Global Error Handler Middleware
 * Tüm hataları merkezi olarak yönetir
 */

import { HttpError } from "../utils/httpError.js";
import { logger } from "../config/logger.js";

const VALIDATION_MESSAGE = "Girdiğiniz bilgilerde hata var.";
const SESSION_ENDED_MESSAGE = "Oturumunuz sona erdi. Tekrar giriş yapın.";
const GENERIC_FAILURE_MESSAGE = "Bir sorun oluştu. Biraz sonra tekrar deneyin.";

function isDekontRoute(req) {
  const url = req?.originalUrl || req?.url || "";
  return url.includes("/dekonts");
}

function logUnhandledError(err, req) {
  const route = `${req?.method ?? "?"} ${req?.originalUrl ?? req?.url ?? "?"}`;
  logger.error({
    type: "unhandled_api_error",
    route,
    err: {
      name: err?.name,
      message: err?.message,
      code: err?.code,
      stack: err?.stack,
    },
  });
}

/**
 * Teknik hata ayrıntısı (Prisma meta, JWT mesajı) yalnızca geliştirmede döner [SEC-25].
 */
function devErrorDetail(detail) {
  return process.env.NODE_ENV === "production" ? {} : { error: detail };
}

export const errorHandler = (err, req, res, next) => {
  // Console.error kaldırıldı - Node.js crash'i önlendi

  // Zod validation hatası
  if (err.name === "ZodError") {
    return res.status(400).json({
      success: false,
      message: VALIDATION_MESSAGE,
      errors: (err.issues && Array.isArray(err.issues)) 
        ? err.issues.map((e) => ({
            field: e.path?.join(".") || "unknown",
            message: e.message || VALIDATION_MESSAGE,
          }))
        : [],
    });
  }

  // Prisma hataları
  if (err.code) {
    // Prisma unique constraint hatası
    if (err.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Bu kayıt zaten mevcut.",
        ...devErrorDetail(`Unique constraint failed on: ${err.meta?.target}`),
      });
    }

    // Prisma foreign key hatası
    if (err.code === "P2003") {
      return res.status(400).json({
        success: false,
        message: "Bağlı kayıt bulunamadı. Listeyi yenileyip tekrar deneyin.",
        ...devErrorDetail("Foreign key constraint failed"),
      });
    }

    // Prisma relation violation (silme kısıtlaması vb.)
    if (err.code === "P2014") {
      return res.status(409).json({
        success: false,
        message: "Bu kayıt bağlı veriler nedeniyle silinemez. Önce ilişkili kayıtları kaldırın.",
        ...devErrorDetail("Relation constraint violation"),
      });
    }

    // Prisma kayıt bulunamadı
    if (err.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Kayıt bulunamadı. Listeyi yenileyip tekrar deneyin.",
        ...devErrorDetail(err.meta?.cause || "Record not found"),
      });
    }
  }

  // JWT hataları
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      success: false,
      message: SESSION_ENDED_MESSAGE,
      ...devErrorDetail(err.message),
    });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      message: SESSION_ENDED_MESSAGE,
      ...devErrorDetail(err.message),
    });
  }

  // HttpError (access.js, service katmanı)
  if (err instanceof HttpError || (err instanceof Error && err.name === "HttpError" && err.statusCode)) {
    const body = {
      success: false,
      message: err.message,
    };
    if (err.data != null) {
      body.data = err.data;
    }
    return res.status(err.statusCode).json(body);
  }

  // Multer (dosya yükleme)
  if (err.name === "MulterError") {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        success: false,
        message: "Dosya boyutu çok büyük. Daha küçük bir dosya seçin.",
      });
    }
    // Multer'in ham İngilizce mesajı ("Unexpected field" vb.) kullanıcıya gitmez [ERR-27].
    logger.warn({ type: "multer_error", code: err.code, field: err.field });
    return res.status(400).json({
      success: false,
      message: "Dosya yüklenemedi. Dosyayı kontrol edip tekrar deneyin.",
    });
  }

  if (err.message?.includes("Desteklenmeyen dosya türü")) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // Rate limit hatası
  if (err.status === 429) {
    return res.status(429).json({
      success: false,
      message: "Çok fazla istek gönderdiniz. Lütfen biraz bekleyip tekrar deneyin.",
      ...devErrorDetail("Rate limit exceeded"),
    });
  }

  // Varsayılan hata (500)
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || "Sunucu hatası";
  const dekontRoute = isDekontRoute(req);

  if (statusCode >= 500 || dekontRoute) {
    logUnhandledError(err, req);
  }

  const clientMessage =
    process.env.NODE_ENV === "production"
      ? dekontRoute
        ? statusCode >= 500
          ? "Dekont yüklenemedi. Lütfen tekrar deneyin."
          : GENERIC_FAILURE_MESSAGE
        : GENERIC_FAILURE_MESSAGE
      : message;

  res.status(statusCode).json({
    success: false,
    message: clientMessage,
    ...(dekontRoute && process.env.NODE_ENV === "production" && {
      errorCode: statusCode >= 500 ? "DEKONT_UPLOAD_FAILED" : "DEKONT_REQUEST_FAILED",
    }),
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
};

/**
 * 404 Not Found Handler
 * Tanımlanmamış route'lar için
 */
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: "İstenen adres bulunamadı.",
  });
};
