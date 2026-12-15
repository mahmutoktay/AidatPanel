import { z } from "zod";

const secret = (min) =>
  z.string({ required_error: "tanımlı değil" }).min(min, `en az ${min} karakter olmalı`);

/**
 * Açılışta ortam değişkenlerini doğrular [SEC-16]. Sorunların listesini döndürür.
 * Üretimde (NODE_ENV=production) admin JWT secret ayrı ve ≥32 karakter olmalıdır;
 * geliştirmede `JWT_SECRET`'a geri düşmeye izin verilir.
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {string[]}
 */
export function validateEnv(env = process.env) {
  const production = env.NODE_ENV === "production";
  const problems = [];

  const base = z.object({
    DATABASE_URL: z.string({ required_error: "tanımlı değil" }).min(1, "boş olamaz"),
    JWT_SECRET: secret(16),
    REFRESH_TOKEN_SECRET: secret(16),
  });
  const parsed = base.safeParse(env);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      problems.push(`${issue.path.join(".")}: ${issue.message}`);
    }
  }

  if (production) {
    const admin = env.ADMIN_JWT_SECRET;
    if (!admin || admin.length < 32) {
      problems.push("ADMIN_JWT_SECRET: üretimde tanımlı ve en az 32 karakter olmalı");
    } else if (admin === env.JWT_SECRET || admin === env.REFRESH_TOKEN_SECRET) {
      problems.push("ADMIN_JWT_SECRET: JWT_SECRET/REFRESH_TOKEN_SECRET ile aynı olamaz");
    }
  }

  return problems;
}

/** Sorun varsa açıklayıcı bir hata fırlatır. */
export function assertEnv(env = process.env) {
  const problems = validateEnv(env);
  if (problems.length > 0) {
    throw new Error(`Geçersiz ortam değişkenleri:\n - ${problems.join("\n - ")}`);
  }
}
