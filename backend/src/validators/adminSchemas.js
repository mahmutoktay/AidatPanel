import { z } from "zod";
import { ADMIN_ROLES } from "../constants/adminPermissions.js";

/** Admin şifre kuralı: en az 12 karakter, en az bir harf ve bir rakam. */
function adminPassword() {
  return z
    .string()
    .min(12, "Şifre en az 12 karakter olmalı.")
    .max(128, "Şifre en fazla 128 karakter olabilir.")
    .regex(/[A-Za-zÇĞİÖŞÜçğıöşü]/, "Şifre en az bir harf içermeli.")
    .regex(/\d/, "Şifre en az bir rakam içermeli.");
}

export const adminSchemas = {
  login: {
    body: z.object({
      email: z.string().trim().email("Geçerli bir e-posta adresi girin."),
      password: z.string().min(1, "Şifrenizi girin."),
    }),
  },
  loginTotp: {
    body: z
      .object({
        challengeToken: z.string().min(10, "Doğrulama adımı geçersiz. Yeniden giriş yapın."),
        code: z.string().trim().regex(/^\d{6}$/, "6 haneli doğrulama kodunu girin.").optional(),
        recoveryCode: z.string().trim().min(10, "Kurtarma kodunu XXXXX-XXXXX biçiminde girin.").max(20).optional(),
      })
      .refine((d) => d.code || d.recoveryCode, { message: "Doğrulama kodu veya kurtarma kodu girin." }),
  },
  changePassword: {
    body: z.object({
      currentPassword: z.string().min(1, "Mevcut şifrenizi girin."),
      newPassword: adminPassword(),
    }),
  },
  totpCode: {
    body: z.object({
      code: z.string().trim().regex(/^\d{6}$/, "6 haneli doğrulama kodunu girin."),
    }),
  },
  totpDisable: {
    body: z.object({
      password: z.string().min(1, "Şifrenizi girin."),
      code: z.string().trim().regex(/^\d{6}$/, "6 haneli doğrulama kodunu girin."),
    }),
  },
  createInvite: {
    body: z.object({
      email: z.string().trim().toLowerCase().email("Geçerli bir e-posta adresi girin."),
      name: z.string().trim().min(2, "Ad en az 2 karakter olmalı.").max(80).optional(),
      role: z.enum(ADMIN_ROLES, { message: "Geçerli bir rol seçin." }),
    }),
  },
  acceptInvite: {
    body: z.object({
      token: z.string().min(20, "Bağlantı geçersiz."),
      name: z.string().trim().min(2, "Adınızı en az 2 karakter olacak şekilde girin.").max(80).optional(),
      password: adminPassword(),
    }),
  },
  updateMember: {
    body: z
      .object({
        role: z.enum(ADMIN_ROLES, { message: "Geçerli bir rol seçin." }).optional(),
        isActive: z.boolean().optional(),
      })
      .refine((d) => d.role !== undefined || d.isActive !== undefined, { message: "Değiştirilecek bir alan seçin." }),
  },
  idParam: {
    params: z.object({ id: z.string().uuid("Kayıt kimliği geçersiz.") }),
  },
  exportKind: {
    params: z.object({
      kind: z.enum(["managers", "subscriptions", "audit"], { message: "Geçerli bir dışa aktarma türü seçin." }),
    }),
  },
  overview: {
    query: z.object({
      days: z.coerce.number().int().refine((n) => [7, 30, 90].includes(n), "Dönem 7, 30 veya 90 gün olmalı.").optional(),
    }),
  },
  refresh: {
    body: z.object({
      refreshToken: z.string().min(10),
    }),
  },
  listUsers: {
    query: z.object({
      q: z.string().optional(),
      role: z.enum(["MANAGER", "RESIDENT"]).optional(),
      deleted: z.enum(["true", "false"]).optional(),
      hasSubscription: z.enum(["true", "false"]).optional(),
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  closeAccount: {
    body: z.object({
      reason: z.string().min(5),
      forceManager: z.boolean().optional(),
    }),
  },
  grantSubscription: {
    body: z.object({
      durationDays: z.coerce.number().int().min(1).max(730),
      plan: z
        .enum(["monthly", "annual", "business_monthly", "business_annual"])
        .optional(),
      reason: z.string().min(3),
    }),
  },
  createPromo: {
    body: z
      .object({
        userId: z.string().uuid().optional(),
        contact: z.string().min(3).optional(),
        type: z.enum(["FREE_PERIOD", "DISCOUNT_PERCENT"]),
        plan: z.string().optional(),
        durationDays: z.coerce.number().int().optional(),
        discountPercent: z.coerce.number().int().min(1).max(100).optional(),
        reason: z.string().min(3),
        expiresAt: z.string().datetime().optional(),
      })
      .refine((d) => d.userId || d.contact, { message: "Kullanıcı ID veya e-posta/telefon gerekli." }),
  },
  grantByContact: {
    body: z.object({
      contact: z.string().min(3),
      durationDays: z.coerce.number().int().min(1).max(730),
      plan: z
        .enum(["monthly", "annual", "business_monthly", "business_annual"])
        .optional(),
      reason: z.string().min(3),
    }),
  },
  broadcast: {
    body: z.object({
      title: z.string().min(1),
      body: z.string().min(1),
      segment: z
        .object({
          role: z.enum(["MANAGER", "RESIDENT"]).optional(),
          plan: z.string().optional(),
          city: z.string().optional(),
          expiringWithinDays: z.coerce.number().int().optional(),
        })
        .optional(),
    }),
  },
  listSubscriptions: {
    query: z.object({
      plan: z.string().max(40).optional(),
      status: z.string().max(40).optional(),
      platform: z.string().max(40).optional(),
      city: z.string().max(80).optional(),
      expiringWithinDays: z.coerce.number().int().min(1).max(365).optional(),
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  pageOnly: {
    query: z.object({
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  listResidents: {
    query: z.object({
      q: z.string().max(100).optional(),
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  listAuditLogs: {
    query: z.object({
      adminId: z.string().uuid().optional(),
      action: z.string().max(60).optional(),
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  listDekonts: {
    query: z.object({
      status: z.string().optional(),
      lowConfidence: z.enum(["true", "false"]).optional(),
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  listTickets: {
    query: z.object({
      moderation: z.enum(["reported", "needsReview"]).optional(),
      status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]).optional(),
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  analytics: {
    query: z.object({
      period: z.enum(["day", "month"]).optional(),
      role: z.enum(["MANAGER", "RESIDENT"]).optional(),
      days: z.coerce.number().int().min(7).max(365).optional(),
    }),
  },
  listManagers: {
    query: z.object({
      q: z.string().optional(),
      page: z.coerce.number().int().min(1).optional(),
      limit: z.coerce.number().int().min(1).max(100).optional(),
    }),
  },
  broadcastPreview: {
    body: z.object({
      segment: z
        .object({
          role: z.enum(["MANAGER", "RESIDENT"]).optional(),
          plan: z.string().optional(),
          city: z.string().optional(),
          expiringWithinDays: z.coerce.number().int().optional(),
        })
        .optional(),
    }),
  },
};
