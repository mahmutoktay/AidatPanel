/**
 * Tek para yardımcısı [ARC-14]. Toplama/bölme kuruş (tamsayı) üzerinden yapılır,
 * böylece 0.1 + 0.2 gibi float hataları ve kuruş kayıpları oluşmaz.
 * DB'de tutarlar Decimal(…,2); JS tarafında para matematiği buradan geçmelidir.
 */

/** TL değerini kuruşa çevirir (Decimal, string veya number kabul eder). */
export function toCents(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100);
}

/** Kuruşu TL'ye çevirir (en çok 2 ondalık). */
export function fromCents(cents) {
  return Math.round(cents) / 100;
}

/** En yakın kuruşa yuvarlar. */
export function roundMoney(value) {
  return fromCents(toCents(value));
}

/** Tutarları kuruş üzerinden toplar. */
export function sumMoney(values) {
  let cents = 0;
  for (const v of values) cents += toCents(v);
  return fromCents(cents);
}

/**
 * Toplamı n parçaya böler; artan kuruşlar ilk parçalara birer birer dağıtılır,
 * böylece parçaların toplamı her zaman toplama eşittir.
 * @returns {number[]}
 */
export function splitMoney(total, parts) {
  const n = Math.max(1, Math.floor(Number(parts)) || 1);
  const totalCents = toCents(total);
  const base = Math.trunc(totalCents / n);
  const remainder = totalCents - base * n;
  const step = remainder >= 0 ? 1 : -1;
  return Array.from({ length: n }, (_, i) =>
    fromCents(base + (i < Math.abs(remainder) ? step : 0))
  );
}
