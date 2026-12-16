import { errorHandler } from "../src/middlewares/errorHandler.js";

function run(err) {
  const res = {
    statusCode: null,
    body: null,
    status(c) {
      this.statusCode = c;
      return this;
    },
    json(b) {
      this.body = b;
      return this;
    },
  };
  errorHandler(err, { method: "GET", originalUrl: "/api/v1/x" }, res, () => {});
  return res;
}

const prismaP2002 = () =>
  Object.assign(new Error("boom"), { code: "P2002", meta: { target: ["email"] } });

describe("errorHandler teknik ayrıntı sızıntısı [SEC-25]", () => {
  const prev = process.env.NODE_ENV;
  afterEach(() => {
    process.env.NODE_ENV = prev;
  });

  test("üretimde Prisma/JWT ayrıntısı yanıta girmez", () => {
    process.env.NODE_ENV = "production";
    const a = run(prismaP2002());
    expect(a.statusCode).toBe(409);
    expect(a.body).toEqual({ success: false, message: "Bu kayıt zaten mevcut." });

    const jwt = run(Object.assign(new Error("jwt malformed"), { name: "JsonWebTokenError" }));
    expect(jwt.body).toEqual({
      success: false,
      message: "Oturumunuz sona erdi. Tekrar giriş yapın.",
    });

    const nf = run(Object.assign(new Error("x"), { code: "P2025", meta: { cause: "tablo adı" } }));
    expect(nf.body.error).toBeUndefined();
  });

  test("geliştirmede ayrıntı hata ayıklama için döner", () => {
    process.env.NODE_ENV = "development";
    expect(run(prismaP2002()).body.error).toContain("email");
  });
});
