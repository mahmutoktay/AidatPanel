import { jest } from "@jest/globals";

const db = {
  dekont: { findUnique: jest.fn(), update: jest.fn(), updateMany: jest.fn() },
};
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
process.env.DEKONT_AUTO_APPLY_PAYMENT = "true";
jest.unstable_mockModule("../src/services/dekontNotificationService.js", () => ({
  notifyDekontStatus: jest.fn(),
}));
jest.unstable_mockModule("../src/services/dekontOcrRunner.js", () => ({
  extractDekontTextForPipeline: jest.fn(),
}));
jest.unstable_mockModule("../src/services/dekontBusinessRulesService.js", () => ({
  evaluateDekontBusinessRules: jest.fn(),
}));
jest.unstable_mockModule("../src/services/dekontPaymentService.js", () => ({
  applyDekontPayment: jest.fn(),
}));

const { runVerificationPipeline } = await import(
  "../src/services/dekontVerificationService.js"
);
const { extractDekontTextForPipeline } = await import("../src/services/dekontOcrRunner.js");
const { evaluateDekontBusinessRules } = await import(
  "../src/services/dekontBusinessRulesService.js"
);
const { applyDekontPayment } = await import("../src/services/dekontPaymentService.js");

beforeEach(() => {
  db.dekont.findUnique.mockResolvedValue({
    id: "dk-1",
    status: "RECEIVED",
    storedPath: "b1/dk-1.pdf",
    mimeType: "application/pdf",
    building: { managerId: "m1" },
  });
  extractDekontTextForPipeline.mockResolvedValue({
    rawText: "x",
    parsed: { amount: 1000 },
    confidence: 0.9,
  });
  evaluateDekontBusinessRules.mockResolvedValue({ suggestedStatus: "MATCHED" });
});

test("a manager's rejection during OCR is not overwritten or auto-paid [ARC-26]", async () => {
  // RECEIVED → EXTRACTING succeeds; then the manager rejects, so the
  // EXTRACTING → PARSED write matches no row.
  db.dekont.updateMany
    .mockResolvedValueOnce({ count: 1 })
    .mockResolvedValueOnce({ count: 0 });

  await runVerificationPipeline("dk-1", 1, { skipUploadValidation: true });

  expect(db.dekont.updateMany).toHaveBeenCalledTimes(2);
  expect(db.dekont.updateMany.mock.calls[1][0].where).toEqual({
    id: "dk-1",
    status: { in: ["EXTRACTING"] },
  });
  expect(evaluateDekontBusinessRules).not.toHaveBeenCalled();
  expect(applyDekontPayment).not.toHaveBeenCalled();
  expect(db.dekont.update).not.toHaveBeenCalled();
});
