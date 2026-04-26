import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button.jsx";
import Input from "../../components/common/Input.jsx";
import { loginFormSchema } from "../../schemas/loginForm.schema.js";
import { useAuth } from "../../hooks/useAuth.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = async (values) => {
    setServerError("");

    try {
      await login(values);
      navigate("/");
    } catch (error) {
      setServerError(error.response?.data?.error?.message || "No fue posible iniciar sesion");
    }
  };

  return (
    <div className="panel p-8">
      <p className="mb-2 text-xs uppercase tracking-[0.28em] text-app-muted">Acceso</p>
      <h1 className="font-display text-3xl font-semibold">Iniciar sesion</h1>
      <p className="mt-3 text-sm text-app-muted">Accede al panel operativo del negocio activo.</p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Email" error={errors.email?.message} placeholder="admin@negocio.com" {...register("email")} />
        <Input
          label="Contrasena"
          error={errors.password?.message}
          placeholder="Ingresa tu contrasena"
          type="password"
          {...register("password")}
        />
        {serverError ? <p className="text-sm font-medium text-app-danger">{serverError}</p> : null}
        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Ingresando..." : "Ingresar"}
        </Button>
      </form>

      <div className="mt-6 flex items-center justify-between text-sm text-app-muted">
        <Link to="/forgot-password">Recuperar acceso</Link>
        <Link to="/register">Crear negocio</Link>
      </div>
    </div>
  );
}
