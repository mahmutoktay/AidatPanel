import { jest } from "@jest/globals";

const db = {
  dekont: { findUnique: jest.fn(), findMany: jest.fn(), updateMany: jest.fn() },
};
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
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
const enqueue = jest.fn();
jest.unstable_mockModule("../src/services/dekontPipelineQueue.js", () => ({
  enqueueDekontPipeline: enqueue,
}));

const { recoverStuckDekontPipelines } = await import(
  "../src/services/dekontVerificationService.js"
);

beforeEach(() => jest.clearAllMocks());

test("açılışta ara durumdaki dekontlar RECEIVED'a çekilip yeniden kuyruğa alınır [ARC-15]", async () => {
  db.dekont.updateMany.mockResolvedValue({ count: 2 });
  db.dekont.findMany.mockResolvedValue([{ id: "d1" }, { id: "d2" }, { id: "d3" }]);

  const count = await recoverStuckDekontPipelines();

  expect(count).toBe(3);
  expect(db.dekont.updateMany).toHaveBeenCalledWith({
    where: { status: { in: ["EXTRACTING", "PARSED", "PARSE_LOW_CONFIDENCE"] } },
    data: expect.objectContaining({ status: "RECEIVED" }),
  });
  expect(db.dekont.findMany.mock.calls[0][0].where).toEqual({ status: "RECEIVED" });
  expect(enqueue).toHaveBeenCalledTimes(3);
  expect(enqueue.mock.calls.map((c) => c[1].label)).toEqual([
    "recover-d1",
    "recover-d2",
    "recover-d3",
  ]);
});

test("takılı kayıt yoksa kuyruğa bir şey eklenmez [ARC-15]", async () => {
  db.dekont.updateMany.mockResolvedValue({ count: 0 });
  db.dekont.findMany.mockResolvedValue([]);
  expect(await recoverStuckDekontPipelines()).toBe(0);
  expect(enqueue).not.toHaveBeenCalled();
});
