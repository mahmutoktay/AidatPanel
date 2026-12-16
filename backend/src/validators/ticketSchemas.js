import { z } from "zod";
import {
  listPaginationFields,
  ticketCategoryEnum,
  ticketStatusEnum,
  ticketModerationEnum,
} from "./shared.js";

export const ticketSchemas = {
  listByBuilding: {
    params: z.object({
      id: z.string().uuid("Bina bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
    query: z.object({
      status: ticketStatusEnum.optional(),
      category: ticketCategoryEnum.optional(),
      moderation: ticketModerationEnum.optional(),
      ...listPaginationFields,
    }),
  },

  myTickets: {
    query: z.object({
      status: ticketStatusEnum.optional(),
      category: ticketCategoryEnum.optional(),
      moderation: ticketModerationEnum.optional(),
      ...listPaginationFields,
    }),
  },

  getById: {
    params: z.object({
      ticketId: z.string().uuid("Talep bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
  },

  create: {
    params: z.object({
      apartmentId: z.string().uuid("Daire bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
    body: z.object({
      title: z.string().min(1).max(120),
      description: z.string().min(1).max(2000),
      category: ticketCategoryEnum,
    }),
  },

  addUpdate: {
    params: z.object({
      ticketId: z.string().uuid("Talep bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
    body: z.object({
      message: z.string().min(1).max(2000),
    }),
  },

  updateStatus: {
    params: z.object({
      ticketId: z.string().uuid("Talep bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
    body: z.object({
      status: ticketStatusEnum,
    }),
  },

  uploadAttachment: {
    params: z.object({
      ticketId: z.string().uuid("Talep bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
  },
};
