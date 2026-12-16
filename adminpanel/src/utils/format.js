/** Görünüm biçimlendiricileri — saat dilimi her zaman Europe/Istanbul. */
const TZ = "Europe/Istanbul";

const dateFmt = new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" });
const dateTimeFmt = new Intl.DateTimeFormat("tr-TR", {
  timeZone: TZ,
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});
const intFmt = new Intl.NumberFormat("tr-TR");
const moneyWhole = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
const moneyCents = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const relFmt = new Intl.RelativeTimeFormat("tr-TR", { numeric: "auto" });

function toDate(v) {
  if (!v) return null;
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function date(v) {
  const d = toDate(v);
  return d ? dateFmt.format(d) : "—";
}

export function dateTime(v) {
  const d = toDate(v);
  return d ? dateTimeFmt.format(d) : "—";
}

export function num(v) {
  if (v === null || v === undefined || v === "") return "—";
  const n = Number(v);
  return Number.isFinite(n) ? intFmt.format(n) : "—";
}

/** ₺ tutar: tam sayıysa kuruşsuz, değilse 2 hane (mobil ile aynı kural, UX-23). */
export function money(v) {
  if (v === null || v === undefined || v === "") return "—";
  const n = Math.round(Number(v) * 100) / 100;
  if (!Number.isFinite(n)) return "—";
  return `${(Number.isInteger(n) ? moneyWhole : moneyCents).format(n)} ₺`;
}

export function pct(v) {
  return v === null || v === undefined ? "—" : `%${intFmt.format(v)}`;
}

export function hours(v) {
  if (v === null || v === undefined) return "—";
  if (v < 1) return `${Math.max(1, Math.round(v * 60))} dk`;
  if (v < 48) return `${Math.round(v * 10) / 10} sa`;
  return `${Math.round(v / 24)} gün`;
}

export function ago(v) {
  const d = toDate(v);
  if (!d) return "—";
  const diff = (d.getTime() - Date.now()) / 1000;
  const abs = Math.abs(diff);
  if (abs < 60) return relFmt.format(Math.round(diff), "second");
  if (abs < 3600) return relFmt.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return relFmt.format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 45) return relFmt.format(Math.round(diff / 86400), "day");
  return date(d);
}

export function bytes(v) {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let x = n;
  while (x >= 1024 && i < units.length - 1) {
    x /= 1024;
    i += 1;
  }
  return `${intFmt.format(Math.round(x * 10) / 10)} ${units[i]}`;
}

/** Değişim: { change, trend } → "+%12" ve sınıf. */
export function delta(m) {
  if (!m || m.change === null || m.change === undefined) return { text: "yeni", cls: "delta--flat" };
  if (m.change === 0) return { text: "değişim yok", cls: "delta--flat" };
  const sign = m.change > 0 ? "+" : "−";
  const cls = m.trend === "good" ? "delta--good" : m.trend === "bad" ? "delta--bad" : "delta--flat";
  return { text: `${sign}%${intFmt.format(Math.abs(m.change))}`, cls };
}

export function initials(name) {
  return String(name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toLocaleUpperCase("tr-TR") || "")
    .join("");
}

export function qs(base, params) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params || {})) if (v !== undefined && v !== null && v !== "") sp.set(k, v);
  const s = sp.toString();
  return s ? `${base}?${s}` : base;
}
