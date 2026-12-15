/**
 * Süreç içi zamanlanmış işlerin son çalışma bilgisi (admin "Sistem durumu" için).
 * Tek PM2 süreci varsayımıyla bellekte tutulur; yeniden başlatmada sıfırlanır.
 */
const registry = new Map();

/** @param {string} name @param {{ enabled: boolean, intervalMs?: number }} info */
export function registerJob(name, { enabled, intervalMs } = {}) {
  const prev = registry.get(name) ?? {};
  registry.set(name, { ...prev, name, enabled: Boolean(enabled), intervalMs: intervalMs ?? null });
}

export function recordJobRun(name, { ok, error, details } = {}) {
  const prev = registry.get(name) ?? { name, enabled: true };
  const now = new Date();
  registry.set(name, {
    ...prev,
    lastRunAt: now,
    lastOkAt: ok ? now : prev.lastOkAt ?? null,
    lastError: ok ? null : String(error ?? "bilinmeyen hata").slice(0, 300),
    lastDetails: details ?? null,
  });
}

export function getJobHealth() {
  return [...registry.values()];
}
