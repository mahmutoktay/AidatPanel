// Panel, tarayıcının IP'sini API'ye iletir; yoksa API tüm ekibi tek IP sanır (NEW-8, ADM-05).
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startMockApi, admin, ALL_PERMISSIONS } from "./support/mockApi.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ID = "00000000-0000-4000-8000-000000000005";
const state = { me: admin("SUPER_ADMIN", ALL_PERMISSIONS), calls: [], ips: [] };
let api;
let app;
let base;

before(async () => {
  api = await startMockApi(state);
  const port = 44000 + Math.floor(Math.random() * 1000);
  base = `http://127.0.0.1:${port}`;
  app = spawn(process.execPath, ["src/app.js"], {
    cwd: root,
    env: { ...process.env, ADMIN_PORT: String(port), ADMIN_API_BASE: `http://127.0.0.1:${api.address().port}/api/v1/admin`, NODE_ENV: "test" },
    stdio: ["ignore", "pipe", "inherit"],
  });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("panel açılmadı")), 8000);
    app.stdout.on("data", (d) => String(d).includes("Admin panel") && (clearTimeout(t), resolve()));
  });
});

after(() => {
  app?.kill();
  api?.close();
});

const CSRF = "a".repeat(64);
const SESSION = "admin_token=x; admin_refresh=y";
const CASES = [
  ["giriş", "POST", "/auth/login", { email: "a@ornek.com", password: "x" }, ""],
  ["doğrulama kodu", "POST", "/auth/login/totp", { code: "123456" }, "admin_challenge=c"],
  ["davet sayfası", "GET", "/auth/invite/belirtec", null, ""],
  ["davet kabulü", "POST", "/auth/invite/belirtec", { password: "x", passwordConfirm: "x" }, ""],
  ["çıkış", "POST", "/auth/logout", {}, SESSION],
  ["oturum yenileme", "GET", "/", null, "admin_refresh=y"],
  ["sayfa", "GET", "/customers", null, SESSION],
  ["bildirim okundu", "POST", `/notifications/${ID}/read`, {}, SESSION],
  ["tümü okundu", "POST", "/notifications/read-all", {}, SESSION],
  ["yedek indirme", "GET", `/backups/${ID}/download?token=t`, null, SESSION],
];

for (const [name, method, url, form, cookie] of CASES) {
  test(`istemci IP'si API'ye iletilir: ${name}`, async () => {
    state.ips.length = 0;
    await fetch(base + url, {
      method,
      redirect: "manual",
      headers: {
        // nginx gerçek adresi sona ekler; soldaki değer istemcinin uydurmasıdır.
        "X-Forwarded-For": "1.1.1.1, 203.0.113.7",
        cookie: `admin_csrf=${CSRF}; ${cookie}`,
        ...(form ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
      },
      body: form ? new URLSearchParams({ _csrf: CSRF, ...form }) : undefined,
    });
    assert.ok(state.ips.length > 0, "API'ye istek gitmedi");
    for (const [key, ip] of state.ips) assert.equal(ip, "203.0.113.7", key);
  });
}
