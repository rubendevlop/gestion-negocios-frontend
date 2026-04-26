import { z } from "zod";

export const productFormSchema = z.object({
  name: z.string().min(2, "El nombre es obligatorio"),
  internalCode: z.string().min(1, "El codigo interno es obligatorio"),
  salePrice: z.coerce.number().min(0),
  costPrice: z.coerce.number().min(0),
  stock: z.coerce.number().min(0),
  minStock: z.coerce.number().min(0)
});
