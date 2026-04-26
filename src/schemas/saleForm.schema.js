import { z } from "zod";

export const saleFormSchema = z.object({
  cashRegisterId: z.string().optional(),
  notes: z.string().optional()
});
