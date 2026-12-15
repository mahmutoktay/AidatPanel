import { jest } from "@jest/globals";

jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: {} }));

const limiters = await import("../src/middlewares/rateLimitMiddleware.js");
const authRoutes = (await import("../src/routes/authRoutes.js")).default;

/** Verilen yol+metot için rotaya bağlı ara katman fonksiyonları. */
function handlersOf(path, method) {
  const layer = authRoutes.stack.find(
    (l) => l.route?.path === path && l.route.methods[method]
  );
  expect(layer).toBeDefined();
  return layer.route.stack.map((s) => s.handle);
}

describe("auth rotalarında rate limit bağlantısı [TST-06]", () => {
  test("router geneline authLimiter bağlı", () => {
    expect(authRoutes.stack.some((l) => l.handle === limiters.authLimiter)).toBe(true);
  });

  test.each([
    ["/check-identifier", "identifierLimiter"],
    ["/join", "inviteAttemptLimiter"],
    ["/invite/validate", "inviteAttemptLimiter"],
    ["/invite/validate", "strictLimiter"],
    ["/otp/send", "smsIpLimiter"],
    ["/otp/send", "otpLimiter"],
    ["/otp/verify", "otpLimiter"],
    ["/firebase-phone", "otpLimiter"],
    ["/otp/complete-resident-join", "inviteAttemptLimiter"],
    ["/otp/complete-resident-join", "otpLimiter"],
    ["/forgot-password", "strictLimiter"],
    ["/reset-password", "strictLimiter"],
    ["/rejoin", "inviteAttemptLimiter"],
  ])("%s → %s", (path, limiterName) => {
    expect(handlersOf(path, "post")).toContain(limiters[limiterName]);
  });
});
