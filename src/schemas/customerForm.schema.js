import { z } from "zod";

export const customerFormSchema = z.object({
  name: z.string().min(2, "El nombre es obligatorio"),
  phone: z.string().optional(),
  creditLimit: z.coerce.number().min(0)
});
