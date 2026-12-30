import jwt from "jsonwebtoken";
import { getAdminSecret } from "./adminTokens.js";

function verifiedId(token, secret, type) {
  try {
    const decoded = jwt.verify(token, secret);
    return decoded.type === type ? decoded.id : null;
  } catch {
    return null;
  }
}

/**
 * Genel API limiti: imzası geçerli belirteçte kişiye, aksi halde IP'ye göre sayar. [SEC-12]
 * Limit kimlik doğrulamadan önce çalıştığı için belirteç burada ayrıca doğrulanır (veritabanına gidilmez).
 */
export function apiRateLimitKey(req) {
  const bearer = req.headers.authorization?.startsWith("Bearer ") ? req.headers.authorization.slice(7) : null;
  if (req.path.startsWith("/admin/")) {
    const token = bearer ?? req.cookies?.admin_token;
    const id = token && verifiedId(token, getAdminSecret(), "admin");
    return id ? `admin:${id}` : req.ip;
  }
  const id = bearer && verifiedId(bearer, process.env.JWT_SECRET, undefined);
  return id ? `user:${id}` : req.ip;
}
