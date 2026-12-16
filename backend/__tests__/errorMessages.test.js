import { z } from "zod";
import { errorHandler, notFoundHandler } from "../src/middlewares/errorHandler.js";
import { validate } from "../src/middlewares/validateMiddleware.js";
import { optionalListCursor } from "../src/validators/shared.js";

function mockRes() {
  return {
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
}

function run(err, url = "/api/v1/x") {
  const res = mockRes();
  errorHandler(err, { method: "GET", originalUrl: url }, res, () => {});
  return res;
}

/** validate() middleware'inden geçen ZodError'ı errorHandler'a verir. */
function runValidation(schema, body) {
  let captured = null;
  validate({ body: schema })({ body }, mockRes(), (err) => {
    captured = err;
  });
  return run(captured);
}

describe("kullanıcıya giden hata metinleri [ERR-06..08, ERR-24..27]", () => {
  const prev = process.env.NODE_ENV;
  afterEach(() => {
    process.env.NODE_ENV = prev;
  });

  test("P2002 → 409, P2003 → anlaşılır metin", () => {
    process.env.NODE_ENV = "production";
    const dup = run(Object.assign(new Error("x"), { code: "P2002" }));
    expect(dup.statusCode).toBe(409);
    expect(dup.body.message).toBe("Bu kayıt zaten mevcut.");

    const fk = run(Object.assign(new Error("x"), { code: "P2003" }));
    expect(fk.statusCode).toBe(400);
    expect(fk.body.message).toBe(
      "Bağlı kayıt bulunamadı. Listeyi yenileyip tekrar deneyin."
    );
  });

  test("zod varsayılan mesajları Türkçe; üst mesaj 'Girdiğiniz bilgilerde hata var.'", () => {
    const schema = z.object({
      name: z.string().min(1),
      body: z.string().max(3),
      count: z.number(),
      id: z.string().uuid(),
      kind: z.enum(["A", "B"]),
      email: z.string().email(),
    });
    const res = runValidation(schema, {
      name: "",
      body: "uzun metin",
      count: "beş",
      id: "nope",
      kind: "C",
      email: "x",
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Girdiğiniz bilgilerde hata var.");
    const byField = Object.fromEntries(res.body.errors.map((e) => [e.field, e.message]));
    expect(byField).toEqual({
      name: "Bu alan boş bırakılamaz.",
      body: "En fazla 3 karakter girebilirsiniz.",
      count: "Bu alana bir sayı girin.",
      id: "Seçilen kayıt bulunamadı. Listeyi yenileyip tekrar deneyin.",
      kind: "Seçilen değer geçersiz. Listeden bir seçenek seçin.",
      email: "Geçerli bir e-posta adresi girin.",
    });
    for (const e of res.body.errors) {
      expect(e.message).not.toMatch(/Required|Expected|Invalid|String must|Number must/);
    }
  });

  test("eksik zorunlu alan", () => {
    const res = runValidation(z.object({ title: z.string() }), {});
    expect(res.body.errors[0].message).toBe("Zorunlu bir alan boş bırakıldı.");
  });

  test("şemadaki özel mesaj korunur", () => {
    const res = runValidation(z.object({ name: z.string().min(2, "İsim en az 2 karakter olmalıdır") }), {
      name: "a",
    });
    expect(res.body.errors[0].message).toBe("İsim en az 2 karakter olmalıdır");
  });

  test("liste imleci jargonu yok", () => {
    const res = runValidation(z.object({ cursor: optionalListCursor }), { cursor: "x" });
    expect(res.body.errors[0].message).not.toMatch(/cursor/i);
  });

  test("JWT hataları 'token' kelimesi içermez", () => {
    for (const name of ["JsonWebTokenError", "TokenExpiredError"]) {
      const res = run(Object.assign(new Error("jwt expired"), { name }));
      expect(res.statusCode).toBe(401);
      expect(res.body.message).toBe("Oturumunuz sona erdi. Tekrar giriş yapın.");
    }
  });

  test("multer ham mesajı sızmaz", () => {
    const res = run(
      Object.assign(new Error("Unexpected field"), {
        name: "MulterError",
        code: "LIMIT_UNEXPECTED_FILE",
      })
    );
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Dosya yüklenemedi. Dosyayı kontrol edip tekrar deneyin.");

    const big = run(
      Object.assign(new Error("File too large"), { name: "MulterError", code: "LIMIT_FILE_SIZE" })
    );
    expect(big.statusCode).toBe(413);
    expect(big.body.message).toContain("Dosya boyutu");
  });

  test("404 yolu yanıtta görünmez", () => {
    const res = mockRes();
    notFoundHandler({ method: "GET", originalUrl: "/api/v1/gizli/yol" }, res);
    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe("İstenen adres bulunamadı.");
    expect(JSON.stringify(res.body)).not.toContain("/api/v1");
  });

  test("üretimde bilinmeyen hata genel ve sade", () => {
    process.env.NODE_ENV = "production";
    const res = run(new Error("db exploded"));
    expect(res.statusCode).toBe(500);
    expect(res.body.message).toBe("Bir sorun oluştu. Biraz sonra tekrar deneyin.");
  });
});

describe("servis hata metinlerinde teknik terim yok [ERR-18, ERR-25, ERR-29]", () => {
  test("HttpError mesajları jargon içermez", async () => {
    const { readdir, readFile } = await import("node:fs/promises");
    const path = await import("node:path");
    const root = path.resolve(process.cwd(), "src");
    const files = [];
    async function walk(dir) {
      for (const ent of await readdir(dir, { withFileTypes: true })) {
        const p = path.join(dir, ent.name);
        if (ent.name.includes("admin")) continue; // admin paneli ayrı ele alınıyor
        if (ent.isDirectory()) await walk(p);
        else if (ent.name.endsWith(".js")) files.push(p);
      }
    }
    await walk(root);
    const httpError = /HttpError\(\s*\d{3},\s*(["'`])((?:(?!\1)[\s\S])*)\1/g;
    const jargon = /twilio|console|token|cursor|ID'si|pipeline|dueId|validasyon|route|\bOCR\b|sunucu|prisma|jwt/i;
    const offenders = [];
    for (const f of files) {
      const src = await readFile(f, "utf8");
      for (const m of src.matchAll(httpError)) {
        if (jargon.test(m[2])) offenders.push(`${path.relative(root, f)}: ${m[2]}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
