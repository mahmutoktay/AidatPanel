import { jest } from "@jest/globals";

const processExpiredTicketRestrictions = jest.fn();
jest.unstable_mockModule("../src/services/ticketModerationService.js", () => ({
  processExpiredTicketRestrictions,
}));
const { startTicketRestrictionExpiryJob, stopTicketRestrictionExpiryJob } = await import(
  "../src/jobs/ticketRestrictionExpiryJob.js"
);

describe("ticketRestrictionExpiryJob [TST-05]", () => {
  const env = { ...process.env };
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    processExpiredTicketRestrictions.mockResolvedValue({ processed: 0 });
  });
  afterEach(() => {
    stopTicketRestrictionExpiryJob();
    jest.useRealTimers();
    process.env = { ...env };
  });

  test("bayrak kapalıyken hiçbir şey zamanlanmaz", async () => {
    delete process.env.TICKET_RESTRICTION_JOB_ENABLED;
    startTicketRestrictionExpiryJob();
    await jest.advanceTimersByTimeAsync(2 * 24 * 60 * 60 * 1000);
    expect(processExpiredTicketRestrictions).not.toHaveBeenCalled();
  });

  test("açılıştan 60 sn sonra çalışır, sonra aralıkla tekrarlar", async () => {
    process.env.TICKET_RESTRICTION_JOB_ENABLED = "true";
    process.env.TICKET_RESTRICTION_JOB_INTERVAL_MS = "120000";
    startTicketRestrictionExpiryJob();

    await jest.advanceTimersByTimeAsync(59_000);
    expect(processExpiredTicketRestrictions).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(2_000);
    expect(processExpiredTicketRestrictions).toHaveBeenCalledTimes(1);

    await jest.advanceTimersByTimeAsync(120_000);
    expect(processExpiredTicketRestrictions).toHaveBeenCalledTimes(2);
  });

  test("hata alınsa da sonraki tur zamanlanır", async () => {
    process.env.TICKET_RESTRICTION_JOB_ENABLED = "true";
    process.env.TICKET_RESTRICTION_JOB_INTERVAL_MS = "60000";
    processExpiredTicketRestrictions.mockRejectedValueOnce(new Error("db down"));
    startTicketRestrictionExpiryJob();

    await jest.advanceTimersByTimeAsync(61_000);
    await jest.advanceTimersByTimeAsync(60_000);
    expect(processExpiredTicketRestrictions).toHaveBeenCalledTimes(2);
  });

  test("stop sonrası çalışmaz", async () => {
    process.env.TICKET_RESTRICTION_JOB_ENABLED = "true";
    startTicketRestrictionExpiryJob();
    stopTicketRestrictionExpiryJob();
    await jest.advanceTimersByTimeAsync(10 * 60 * 1000);
    expect(processExpiredTicketRestrictions).not.toHaveBeenCalled();
  });
});
