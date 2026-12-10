import express from "express";
import request from "supertest";

process.env.SMS_IP_RATE_LIMIT_MAX = "2";
const { smsIpLimiter } = await import("../src/middlewares/rateLimitMiddleware.js");

describe("smsIpLimiter [SEC-08]", () => {
  test("limits SMS requests per IP even when the phone number changes", async () => {
    const app = express();
    app.use(express.json());
    app.post("/otp/send", smsIpLimiter, (_req, res) => res.json({ success: true }));

    const send = (phone) => request(app).post("/otp/send").send({ phone });
    expect((await send("5550000001")).status).toBe(200);
    expect((await send("5550000002")).status).toBe(200);
    const third = await send("5550000003");
    expect(third.status).toBe(429);
    expect(third.body.success).toBe(false);
  });
});
