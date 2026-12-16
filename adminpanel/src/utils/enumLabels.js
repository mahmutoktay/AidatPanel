/** EJS şablonları için enum Türkçe etiketleri ve rozet tonları. */

export const DEKONT_STATUS_TR = {
  RECEIVED: "Alındı",
  EXTRACTING: "Okunuyor",
  EXTRACT_FAILED: "Okunamadı",
  PARSED: "Okundu",
  PARSE_LOW_CONFIDENCE: "Düşük güven",
  MATCHING: "Eşleştiriliyor",
  MATCHED: "Eşleşti",
  MATCH_AMBIGUOUS: "Belirsiz eşleşme",
  UNMATCHED: "Eşleşmedi",
  PAYMENT_APPLIED: "Ödeme işlendi",
  PAYMENT_PARTIAL: "Kısmi ödeme",
  REJECTED: "Reddedildi",
  RECIPIENT_MISMATCH: "Alıcı uyuşmuyor",
  NEEDS_MANAGER_REVIEW: "Yönetici incelemesinde",
};

export const DEKONT_TONE = {
  MATCHED: "ok",
  PAYMENT_APPLIED: "ok",
  PAYMENT_PARTIAL: "info",
  NEEDS_MANAGER_REVIEW: "warn",
  UNMATCHED: "warn",
  PARSE_LOW_CONFIDENCE: "warn",
  MATCH_AMBIGUOUS: "warn",
  EXTRACT_FAILED: "danger",
  RECIPIENT_MISMATCH: "danger",
  REJECTED: "danger",
};

export const SUBSCRIPTION_STATUS_TR = {
  ACTIVE: "Aktif",
  EXPIRED: "Süresi doldu",
  CANCELLED: "İptal edildi",
  TRIAL: "Deneme",
};

export const SUBSCRIPTION_TONE = { ACTIVE: "ok", TRIAL: "info", EXPIRED: "danger", CANCELLED: "" };

export const SUBSCRIPTION_PLAN_TR = {
  monthly: "Aylık",
  annual: "Yıllık",
  business_monthly: "İşletme · aylık",
  business_annual: "İşletme · yıllık",
};

export const PLATFORM_TR = {
  ios: "App Store",
  android: "Google Play",
  admin_grant: "Ekip tanımladı",
  unknown: "Bilinmiyor",
};

export const USER_ROLE_TR = { MANAGER: "Yönetici", RESIDENT: "Sakin" };

export const PROMO_TYPE_TR = { FREE_PERIOD: "Ücretsiz süre", DISCOUNT_PERCENT: "İndirim" };

export const TICKET_STATUS_TR = { OPEN: "Açık", IN_PROGRESS: "İşlemde", RESOLVED: "Çözüldü", CLOSED: "Kapandı" };
export const TICKET_TONE = { OPEN: "warn", IN_PROGRESS: "info", RESOLVED: "ok", CLOSED: "" };

export const TICKET_CATEGORY_TR = {
  COMPLAINT: "Şikâyet",
  REQUEST: "İstek",
  MALFUNCTION: "Arıza",
  OTHER: "Diğer",
};

export const ADMIN_ROLE_TR = {
  SUPER_ADMIN: "Süper Admin",
  OPERATIONS: "Operasyon",
  SUPPORT: "Destek",
  VIEWER: "Salt okunur",
};

export const ADMIN_ROLE_DESC = {
  SUPER_ADMIN: "Her şey: ekip, yedekler, hesap kapatma. İki adımlı doğrulama zorunlu.",
  OPERATIONS: "Abonelik, promosyon, bildirim ve müşteri işlemleri. Ekip ve yedek yok.",
  SUPPORT: "Müşteri görüntüleme, şifre sıfırlama, abonelik tanımlama. Toplu bildirim yok.",
  VIEWER: "Yalnız görüntüler; e-posta ve telefonlar maskelenir.",
};

export const AUDIT_ACTION_TR = {
  ADMIN_LOGIN: "Giriş yaptı",
  ADMIN_LOGOUT: "Çıkış yaptı",
  ADMIN_LOGIN_FAILED: "Hatalı giriş denemesi",
  ADMIN_LOCKED: "Hesap kilitlendi",
  ADMIN_PASSWORD_CHANGED: "Şifresini değiştirdi",
  ADMIN_TOTP_ENABLED: "İki adımlı doğrulamayı açtı",
  ADMIN_TOTP_DISABLED: "İki adımlı doğrulamayı kapattı",
  ADMIN_RECOVERY_CODES_REGENERATED: "Kurtarma kodlarını yeniledi",
  ADMIN_SESSION_REVOKED: "Bir oturumu kapattı",
  ADMIN_SESSIONS_REVOKED: "Diğer oturumlarını kapattı",
  ADMIN_SESSION_REUSE_DETECTED: "Şüpheli oturum kullanımı engellendi",
  ADMIN_INVITE_CREATED: "Ekip daveti oluşturdu",
  ADMIN_INVITE_REVOKED: "Daveti iptal etti",
  ADMIN_INVITE_ACCEPTED: "Daveti kabul etti",
  ADMIN_PASSWORD_LINK_CREATED: "Şifre belirleme bağlantısı oluşturdu",
  ADMIN_PASSWORD_SET_VIA_LINK: "Bağlantıyla şifre belirledi",
  ADMIN_MEMBER_UPDATED: "Ekip üyesini güncelledi",
  ADMIN_MEMBER_TOTP_RESET: "Üyenin iki adımlı doğrulamasını sıfırladı",
  ADMIN_MEMBER_UNLOCKED: "Üyenin kilidini kaldırdı",
  ADMIN_MEMBER_SESSIONS_REVOKED: "Üyenin oturumlarını kapattı",
  USER_VIEW: "Müşteri kaydını görüntüledi",
  PASSWORD_RESET: "Müşteriye şifre sıfırlama gönderdi",
  ACCOUNT_DELETE: "Müşteri hesabını kapattı",
  SUBSCRIPTION_GRANT: "Abonelik tanımladı",
  PROMO_CREATE: "Promosyon oluşturdu",
  NOTIFICATION_BROADCAST: "Toplu bildirim gönderdi",
  BACKUP_CREATE: "Yedek aldı",
  BACKUP_DOWNLOAD_TOKEN: "Yedek indirdi",
  DATA_EXPORT: "Veri dışa aktardı",
};

export const HEALTH_LEVEL_TR = { healthy: "Sağlıklı", watch: "İzlenmeli", risk: "Risk altında" };
export const HEALTH_TONE = { healthy: "ok", watch: "warn", risk: "danger" };

export function tr(map, key) {
  return (key && map[key]) ?? key ?? "—";
}
