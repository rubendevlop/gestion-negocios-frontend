import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Button from "../../components/common/Button.jsx";
import Input from "../../components/common/Input.jsx";
import { authApi } from "../../api/authApi.js";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      businessName: "",
      commercialName: "",
      businessType: "retail_basic"
    }
  });

  const onSubmit = async (values) => {
    setServerError("");

    try {
      await authApi.register(values);
      navigate("/login");
    } catch (error) {
      setServerError(error.response?.data?.error?.message || "No fue posible registrar el negocio");
    }
  };

  return (
    <div className="panel p-8">
      <p className="mb-2 text-xs uppercase tracking-[0.28em] text-app-muted">Onboarding</p>
      <h1 className="font-display text-3xl font-semibold">Crear negocio</h1>

      <form className="mt-8 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Nombre" {...register("firstName")} />
        <Input label="Apellido" {...register("lastName")} />
        <Input label="Email" type="email" {...register("email")} />
        <Input label="Contrasena" type="password" {...register("password")} />
        <Input label="Razon social" {...register("businessName")} />
        <Input label="Nombre comercial" {...register("commercialName")} />
        <label className="block">
          <span className="field-label">Rubro</span>
          <select className="field-input" {...register("businessType")}>
            <option value="retail_basic">Kiosco / almacén</option>
            <option value="fresh_weighted">Peso / frescos</option>
            <option value="hardware_measure">Ferretería / medidas</option>
            <option value="distributor_route">Distribuidora</option>
            <option value="food_service">Comida / delivery</option>
          </select>
        </label>
        {serverError ? <p className="text-sm font-medium text-app-danger">{serverError}</p> : null}
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Creando..." : "Crear negocio"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-app-muted">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesion</Link>
      </p>
    </div>
  );
}
