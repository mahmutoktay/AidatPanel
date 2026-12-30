/**
 * Yalnız aynı makineden (nginx, admin panel) gelen X-Forwarded-For'a güvenilir. İstemci zinciri [SEC-12]:
 * tarayıcı/uygulama → nginx → API ve tarayıcı → Cloudflare → nginx → admin panel → API.
 */
export const TRUST_PROXY = "loopback";

/** Üretimde API'ye yalnız aynı makineden bağlanılır; geliştirmede telefon/emülatör için tüm ağ açık. */
export function listenHost(env = process.env) {
  return env.HOST || (env.NODE_ENV === "production" ? "127.0.0.1" : undefined);
}
