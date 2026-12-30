const API_BASE = (process.env.ADMIN_API_BASE || "http://localhost:4200/api/v1/admin").replace(/\/$/, "");

/**
 * Backend admin API çağrısı. Hiçbir zaman fırlatmaz; ağ hatasında `fetchError: true` döner.
 * @returns {Promise<{ status: number, ok: boolean, json: any, fetchError?: boolean }>}
 */
export async function adminApi(path, { method = "GET", body, cookies, query, userAgent, clientIp } = {}) {
  const url = new URL(`${API_BASE}${path}`);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
    }
  }

  const headers = { Accept: "application/json" };
  if (body) headers["Content-Type"] = "application/json";
  if (cookies) headers.Cookie = cookies;
  if (userAgent) headers["User-Agent"] = String(userAgent).slice(0, 300);
  if (clientIp) headers["X-Forwarded-For"] = clientIp;

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(Number(process.env.ADMIN_API_TIMEOUT_MS) || 20000),
    });
    const json = await res.json().catch(() => ({}));
    return { status: res.status, ok: res.ok, json, headers: res.headers };
  } catch (err) {
    console.error(`[adminApi] ${method} ${path} başarısız: ${err.message}`);
    return {
      status: 0,
      ok: false,
      json: { success: false, message: "Yönetim servisine ulaşılamadı. Biraz sonra tekrar deneyin." },
      fetchError: true,
    };
  }
}

export function cookieHeader(req) {
  const parts = [];
  if (req.cookies?.admin_token) parts.push(`admin_token=${req.cookies.admin_token}`);
  if (req.cookies?.admin_refresh) parts.push(`admin_refresh=${req.cookies.admin_refresh}`);
  return parts.join("; ");
}

/** API'nin limitleri, oturum listesi ve denetim kaydı panel sunucusunu değil gerçek istemciyi görsün. [SEC-12] */
export function clientContext(req) {
  return { userAgent: req.get("user-agent"), clientIp: req.ip };
}

/** İstek bağlamıyla (çerez + tarayıcı + IP) API çağrısı. */
export function api(req, path, opts = {}) {
  return adminApi(path, { cookies: cookieHeader(req), ...clientContext(req), ...opts });
}

/** Hata mesajı: doğrulama hatalarında alan ayrıntılarını da birleştirir. */
export function apiMessage(result, fallback = "İşlem tamamlanamadı. Tekrar deneyin.") {
  const json = result?.json || {};
  const details = Array.isArray(json.errors)
    ? json.errors.map((e) => (typeof e === "string" ? e : e?.message)).filter(Boolean)
    : [];
  const base = json.message || fallback;
  return details.length ? `${base} ${[...new Set(details)].join(" ")}` : base;
}

export { API_BASE };
