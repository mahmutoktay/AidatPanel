import { z } from "zod";

const yearField = z.string().regex(/^\d{4}$/, "Yılı dört haneli girin (örnek: 2026).");
const monthField = z
  .string()
  .regex(/^(?:[1-9]|1[0-2])$/, "Ay 1 ile 12 arasında olmalıdır.");

export const reportSchemas = {
  buildingReport: {
    params: z.object({
      id: z.string().uuid("Bina bulunamadı. Listeyi yenileyip tekrar deneyin."),
    }),
    query: z
      .object({
        type: z.enum(["monthly", "annual"], {
          errorMap: () => ({
            message: "Rapor türü seçin: aylık veya yıllık.",
          }),
        }),
        year: yearField,
        month: monthField.optional(),
      })
      .superRefine((q, ctx) => {
        if (q.type === "monthly" && !q.month) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Aylık rapor için ay seçin.",
            path: ["month"],
          });
        }
        if (q.type === "annual" && q.month) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Yıllık raporda ay seçilmez.",
            path: ["month"],
          });
        }
      }),
  },
};
