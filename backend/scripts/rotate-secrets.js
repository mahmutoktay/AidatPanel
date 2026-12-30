#!/usr/bin/env node
/**
 * Sır yenileme [SEC-26]. Sunucuda, API dizininde çalıştırılır. Hiçbir komut sır değeri yazdırmaz.
 *
 *   node scripts/rotate-secrets.js check [--as-production]
 *   node scripts/rotate-secrets.js jwt --totp-enrolled N
 *   node scripts/rotate-secrets.js probe --old-env <yedek>        (eski sır her uçta reddediliyor mu)
 *   node scripts/rotate-secrets.js set NODE_ENV=production ...    (yalnız sır olmayan ayarlar)
 *   node scripts/rotate-secrets.js db                             (root; ALTER ROLE + DATABASE_URL)
 *   node scripts/rotate-secrets.js probe-db --old-env <yedek>
 *   node scripts/rotate-secrets.js webhook-stage | webhook-apply
 *   node scripts/rotate-secrets.js probe-webhook --old-env <yedek>
 *
 * Ortak seçenekler: --env <yol> (varsayılan ./.env), --base <API adresi>
 * Yazan komutlar önce .env.bak-pre-sec26-* yedeği alır ve yolunu yazar. API'yi yeniden başlatmaz.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { parse } from "dotenv";
import jwt from "jsonwebtoken";
import {
  applyEnvUpdates,
  buildJwtUpdates,
  describeEnv,
  effectiveAdminSecret,
  newSecret,
  replaceDbPassword,
} from "./lib/envRotation.js";
import { validateEnv } from "../src/config/env.js";

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    env: { type: "string", default: ".env" },
    base: { type: "string" },
    "old-env": { type: "string" },
    "totp-enrolled": { type: "string" },
    "as-production": { type: "boolean", default: false },
    "webhook-file": { type: "string", default: "/root/rc-webhook-yeni" },
  },
});
const [command, ...rest] = positionals;
const SETTABLE = ["NODE_ENV", "API_RATE_LIMIT_MAX", "OTP_RATE_LIMIT_MAX", "RESEND_FROM_EMAIL"];

const envPath = path.resolve(opts.env);
const readEnv = (file = envPath) => parse(fs.readFileSync(file));

function readOldEnv() {
  if (!opts["old-env"]) throw new Error("--old-env <yedek dosya> gerekli.");
  return readEnv(opts["old-env"]);
}

function backupEnv(step) {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const target = path.join(path.dirname(envPath), `.env.bak-pre-sec26-${step}-${stamp}`);
  fs.writeFileSync(target, fs.readFileSync(envPath), { mode: 0o600, flag: "wx" });
  console.log(`Yedek: ${target}`);
}

/** Yerinde yazar: dosya sahibi ve izinleri değişmez. */
function updateEnv(step, updates, beforeWrite) {
  const next = applyEnvUpdates(fs.readFileSync(envPath, "utf8"), updates);
  backupEnv(step);
  beforeWrite?.();
  fs.writeFileSync(envPath, next);
  console.log(`Güncellendi: ${Object.keys(updates).join(", ")}. API'yi yeniden başlatın.`);
}

function apiBase() {
  return opts.base ?? `http://127.0.0.1:${readEnv().PORT || 4200}/api/v1`;
}

async function call(method, route, { token, body } = {}) {
  const res = await fetch(apiBase() + route, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => null);
  return { status: res.status, message: String(json?.message ?? "") };
}

function report(label, ok, detail) {
  console.log(`${ok ? "GEÇTİ" : "KALDI"}  ${label}${ok ? "" : `  → ${detail}`}`);
  if (!ok) process.exitCode = 1;
}

/** İmza geçerliyse API "hesap yok", değilse "oturum bitti" der; gerçek kullanıcı gerekmez. */
async function probeTokens() {
  const oldEnv = readOldEnv();
  const env = readEnv();
  const id = "sec26-yoklama";
  const sign = (payload, secret) => jwt.sign(payload, secret, { expiresIn: "2m" });

  const cases = [
    {
      name: "GET /me", secretOf: (e) => e.JWT_SECRET, payload: { id, role: "MANAGER" },
      send: (token) => call("GET", "/me", { token }),
      rejected: "Oturumunuz sona erdi", accepted: "Hesabınız bulunamadı",
    },
    {
      name: "POST /auth/refresh", secretOf: (e) => e.REFRESH_TOKEN_SECRET, payload: { id, role: "MANAGER", rv: 0 },
      send: (token) => call("POST", "/auth/refresh", { body: { refreshToken: token } }),
      rejected: "Oturum sonlandırıldı", accepted: "Kullanıcı bulunamadı",
    },
    {
      name: "GET /admin/auth/me", secretOf: effectiveAdminSecret, payload: { id, role: "SUPER_ADMIN", type: "admin" },
      send: (token) => call("GET", "/admin/auth/me", { token }),
      rejected: "Oturumunuzun süresi doldu", accepted: "Oturumunuz sonlandırılmış",
    },
  ];

  for (const c of cases) {
    if (c.secretOf(oldEnv) === c.secretOf(env)) {
      report(`${c.name} sır değişmiş`, false, "eski ve yeni sır aynı");
      continue;
    }
    for (const [label, source, expected] of [["eski sır reddedilir", oldEnv, c.rejected], ["yeni sır tanınır", env, c.accepted]]) {
      const r = await c.send(sign(c.payload, c.secretOf(source)));
      report(`${c.name} ${label}`, r.status === 401 && r.message.startsWith(expected), `${r.status} ${r.message}`);
    }
  }
}

function rotateDb() {
  const url = readEnv().DATABASE_URL;
  const { hostname, username } = new URL(url);
  if (!["localhost", "127.0.0.1", "[::1]"].includes(hostname)) throw new Error("Veritabanı bu makinede değil; elle yenileyin.");
  const role = decodeURIComponent(username);
  if (!/^\w[\w-]*$/.test(role) || role === "postgres") throw new Error("Beklenmeyen veritabanı rolü; elle yenileyin.");

  const password = newSecret();
  updateEnv("db", { DATABASE_URL: replaceDbPassword(url, password) }, () => {
    // SQL stdin ile gider: şifre süreç listesine ve PostgreSQL günlüğüne düşmez.
    const sql = [
      "SET log_statement = 'none';",
      "SET log_min_duration_statement = -1;",
      "SET log_min_error_statement = 'panic';",
      `ALTER ROLE "${role}" WITH PASSWORD '${password}';`,
    ].join("\n");
    const r = spawnSync("sudo", ["-u", "postgres", "psql", "-X", "-q", "-v", "ON_ERROR_STOP=1"], { input: sql, cwd: "/" });
    if (r.status !== 0) throw new Error("ALTER ROLE başarısız; .env değiştirilmedi.");
  });
}

async function probeDb() {
  const { default: pg } = await import("pg");
  const attempt = async (url) => {
    const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 5000 });
    try {
      await client.connect();
      await client.query("SELECT 1");
      return "bağlandı";
    } catch (e) {
      return e.code ?? "bağlantı hatası";
    } finally {
      await client.end().catch(() => {});
    }
  };
  const oldResult = await attempt(readOldEnv().DATABASE_URL);
  report("eski veritabanı şifresi reddedilir", oldResult === "28P01", oldResult);
  const newResult = await attempt(readEnv().DATABASE_URL);
  report("yeni veritabanı şifresi çalışır", newResult === "bağlandı", newResult);
}

/** Boş gövde: doğru sırla 400 (geçersiz gövde), yanlış sırla 401. Kayıt oluşturmaz. */
async function probeWebhook() {
  const send = (secret) => call("POST", "/subscription/webhook/revenuecat", { token: secret, body: {} });
  const oldResult = await send(readOldEnv().REVENUECAT_WEBHOOK_SECRET);
  report("eski webhook sırrı reddedilir", oldResult.status === 401, oldResult.status);
  const newResult = await send(readEnv().REVENUECAT_WEBHOOK_SECRET);
  report("yeni webhook sırrı tanınır", newResult.status === 400, newResult.status);
}

const commands = {
  check() {
    const env = readEnv();
    console.table(describeEnv(env));
    console.log(`NODE_ENV: ${env.NODE_ENV ?? "(tanımsız)"}`);
    const problems = validateEnv(opts["as-production"] ? { ...env, NODE_ENV: "production" } : env);
    for (const p of problems) console.log(`SORUN: ${p}`);
    if (problems.length > 0) process.exitCode = 1;
    else console.log("Ortam doğrulaması temiz.");
  },
  jwt() {
    updateEnv("jwt", buildJwtUpdates(readEnv(), Number(opts["totp-enrolled"] ?? NaN)));
  },
  probe: probeTokens,
  set() {
    const updates = Object.fromEntries(rest.map((pair) => pair.split("=", 2)));
    const keys = Object.keys(updates);
    if (keys.length === 0 || keys.some((k) => !SETTABLE.includes(k) || !updates[k])) {
      throw new Error(`Yalnız şunlar ayarlanır: ${SETTABLE.map((k) => `${k}=<değer>`).join(", ")}`);
    }
    updateEnv("set", updates);
  },
  db: rotateDb,
  "probe-db": probeDb,
  "webhook-stage"() {
    fs.writeFileSync(opts["webhook-file"], `${newSecret()}\n`, { mode: 0o600, flag: "wx" });
    console.log(`Yeni webhook sırrı dosyada: ${opts["webhook-file"]}`);
  },
  "webhook-apply"() {
    const secret = fs.readFileSync(opts["webhook-file"], "utf8").trim();
    if (!/^[0-9a-f]{96}$/.test(secret)) throw new Error("Webhook dosyası beklenen biçimde değil.");
    updateEnv("webhook", { REVENUECAT_WEBHOOK_SECRET: secret });
  },
  "probe-webhook": probeWebhook,
};

if (!Object.hasOwn(commands, command ?? "")) {
  console.error(`Komutlar: ${Object.keys(commands).join(", ")}`);
  process.exit(1);
}
try {
  await commands[command]();
} catch (e) {
  console.error(`HATA: ${e.message}`);
  process.exit(1);
}
