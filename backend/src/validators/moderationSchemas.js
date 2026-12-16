import { z } from "zod";

export const moderationSchemas = {
  reportTicket: {
    params: z.object({
      ticketId: z.string().uuid("Talep bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
    body: z.object({
      ticketUpdateId: z.string().uuid("Talep güncellemesi bulunamadı. Listeyi yenileyip tekrar deneyin.").optional(),
    }),
  },

  createRestriction: {
    params: z.object({
      apartmentId: z.string().uuid("Daire bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
    body: z.object({
      ticketId: z.string().uuid("Talep bulunamadı. Listeyi yenileyip tekrar deneyin."),
      note: z.string().trim().min(3, "Gerekçe en az 3 karakter olmalıdır").max(300),
    }),
  },

  getApartmentRestriction: {
    params: z.object({
      apartmentId: z.string().uuid("Daire bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
  },
};
