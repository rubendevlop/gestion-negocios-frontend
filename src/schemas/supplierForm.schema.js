import { z } from "zod";

export const supplierFormSchema = z.object({
  name: z.string().min(2, "El nombre es obligatorio"),
  phone: z.string().optional(),
  currentBalance: z.coerce.number().min(0)
});
