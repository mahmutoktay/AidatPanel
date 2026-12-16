// Her panel sayfası sahte API'ye karşı hatasız çizilir; izinler menüyü ve erişimi doğru sınırlar; kullanıcı verisi kaçışlanır.
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startMockApi, admin, ALL_PERMISSIONS } from "./support/mockApi.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const state = { me: admin("SUPER_ADMIN", ALL_PERMISSIONS), calls: [] };
let api;
let app;
let base;

before(async () => {
  api = await startMockApi(state);
  const port = 43000 + Math.floor(Math.random() * 1000);
  base = `http://127.0.0.1:${port}`;
  app = spawn(process.execPath, ["src/app.js"], {
    cwd: root,
    env: { ...process.env, ADMIN_PORT: String(port), ADMIN_API_BASE: `http://127.0.0.1:${api.address().port}/api/v1/admin`, NODE_ENV: "test" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  app.stderr.on("data", (d) => (stderr += d));
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`panel açılmadı: ${stderr}`)), 8000);
    app.stdout.on("data", (d) => String(d).includes("Admin panel") && (clearTimeout(t), resolve()));
  });
});

after(() => {
  app?.kill();
  api?.close();
});

async function get(p, { cookie = "admin_token=x" } = {}) {
  const res = await fetch(base + p, { headers: { cookie }, redirect: "manual" });
  return { status: res.status, location: res.headers.get("location"), html: await res.text() };
}

const PAGES = [
  ["/", "Genel bakış"],
  ["/?days=7", "Genel bakış"],
  ["/customers", "Yöneticiler"],
  ["/customers?q=yok&hasSubscription=false", "Yöneticiler"],
  ["/users/00000000-0000-4000-8000-000000000002", "Müşteri sağlığı"],
  ["/explorer", "Bina gezgini"],
  ["/explorer?apartment=00000000-0000-4000-8000-000000000007", "Daire 1"],
  ["/search?q=ali", "Kişi arama"],
  ["/search?q=ali&role=RESIDENT", "Sakinler"],
  ["/subscriptions", "Abonelikler"],
  ["/subscriptions/promos", "Promosyonlar"],
  ["/ops/dekonts", "Dekont kuyruğu"],
  ["/ops/dekonts?status=EXTRACT_FAILED", "Okunamadı"],
  ["/ops/tickets", "Talep moderasyonu"],
  ["/broadcast", "Bildirim gönder"],
  ["/analytics", "Günlük aktif kullanıcı"],
  ["/analytics?days=90&role=MANAGER", "Günlük aktif kullanıcı"],
  ["/team", "Ekibe davet et"],
  ["/security", "Açık oturumlar"],
  ["/audit", "Denetim kayıtları"],
  ["/backups", "Şimdi yedekle"],
  ["/system", "Sistem durumu"],
];

for (const [p, text] of PAGES) {
  test(`${p} çizilir`, async () => {
    const r = await get(p);
    assert.equal(r.status, 200, r.html.slice(0, 500));
    assert.ok(r.html.includes(text), `"${text}" yok`);
    assert.ok(!r.html.includes("<b>Yılmaz</b>"), "kullanıcı adı kaçışlanmamış");
    assert.ok(!/ReferenceError|TypeError|is not defined/.test(r.html), "şablon hatası");
  });
}

test("TOTP kurulum sayfası karekod verisini içerir", async () => {
  state.me = admin("SUPER_ADMIN", ALL_PERMISSIONS, { totpEnabled: false });
  try {
    const r = await get("/security/totp");
    assert.equal(r.status, 200);
    assert.match(r.html, /data-qr="otpauth:/);
  } finally {
    state.me = admin("SUPER_ADMIN", ALL_PERMISSIONS);
  }
});

test("TOTP kurulumu zorunluysa diğer sayfalar kuruluma yönlenir", async () => {
  state.me = admin("SUPER_ADMIN", ALL_PERMISSIONS, { totpEnabled: false, requiresTotpSetup: true });
  try {
    const r = await get("/customers");
    assert.equal(r.status, 302);
    assert.equal(r.location, "/security/totp");
  } finally {
    state.me = admin("SUPER_ADMIN", ALL_PERMISSIONS);
  }
});

test("Salt okunur rol: menüde ekip/yedek yok, sayfalar 403", async () => {
  state.me = admin("VIEWER", ["dashboard.view", "customers.view", "dekonts.view", "tickets.view", "analytics.view"], { roleLabel: "Salt okunur" });
  try {
    const home = await get("/");
    assert.equal(home.status, 200);
    assert.ok(!home.html.includes('href="/team"'));
    assert.ok(!home.html.includes('href="/backups"'));
    assert.equal((await get("/backups")).status, 403);
    assert.equal((await get("/team")).status, 403);
    const user = await get("/users/00000000-0000-4000-8000-000000000002");
    assert.ok(!user.html.includes("/close-account"));
    assert.ok(!user.html.includes("/grant\""));
  } finally {
    state.me = admin("SUPER_ADMIN", ALL_PERMISSIONS);
  }
});

test("oturum yoksa girişe yönlenir ve dönüş adresi korunur", async () => {
  const r = await get("/customers?q=a", { cookie: "" });
  assert.equal(r.status, 302);
  assert.equal(r.location, "/auth/login?next=%2Fcustomers%3Fq%3Da");
});

test("giriş ve davet sayfaları çizilir", async () => {
  const login = await get("/auth/login", { cookie: "" });
  assert.equal(login.status, 200);
  assert.match(login.html, /E-posta adresi/);
  const invite = await get("/auth/invite/abcdefghijklmnopqrstuvwxyz", { cookie: "" });
  assert.equal(invite.status, 200);
  assert.match(invite.html, /Ekibe katılın/);
});

test("CSV dışa aktarma dosya olarak iner", async () => {
  const res = await fetch(base + "/export/managers", { headers: { cookie: "admin_token=x" } });
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-disposition"), /attachment; filename="yoneticiler.csv"/);
});

test("bilinmeyen sayfa 404", async () => {
  assert.equal((await get("/olmayan-sayfa")).status, 404);
});

test("eski adresler yeni sayfalara yönlenir", async () => {
  const r = await get("/growth?status=ACTIVE");
  assert.equal(r.status, 301);
  assert.equal(r.location, "/subscriptions?status=ACTIVE");
});
