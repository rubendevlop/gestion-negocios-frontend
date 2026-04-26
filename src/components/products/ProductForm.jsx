import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../common/Button.jsx";
import Input from "../common/Input.jsx";
import { productFormSchema } from "../../schemas/productForm.schema.js";

export default function ProductForm({ defaultValues, onSubmit, isSubmitting }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: defaultValues || {
      name: "",
      internalCode: "",
      salePrice: 0,
      costPrice: 0,
      stock: 0,
      minStock: 0
    }
  });

  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Nombre" error={errors.name?.message} {...register("name")} />
      <Input label="Codigo interno" error={errors.internalCode?.message} {...register("internalCode")} />
      <Input label="Precio de venta" error={errors.salePrice?.message} step="0.01" type="number" {...register("salePrice")} />
      <Input label="Precio de costo" error={errors.costPrice?.message} step="0.01" type="number" {...register("costPrice")} />
      <Input label="Stock actual" error={errors.stock?.message} step="0.001" type="number" {...register("stock")} />
      <Input label="Stock minimo" error={errors.minStock?.message} step="0.001" type="number" {...register("minStock")} />
      <div className="md:col-span-2">
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Guardando..." : "Guardar producto"}
        </Button>
      </div>
    </form>
  );
}
