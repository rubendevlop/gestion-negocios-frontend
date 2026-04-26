import { useState } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../../api/authApi.js";
import Button from "../../components/common/Button.jsx";
import Input from "../../components/common/Input.jsx";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    await authApi.forgotPassword({ email });
    setMessage("Si el email existe, el backend ya dejo preparada la recuperacion.");
  };

  return (
    <div className="panel p-8">
      <p className="mb-2 text-xs uppercase tracking-[0.28em] text-app-muted">Recuperacion</p>
      <h1 className="font-display text-3xl font-semibold">Recuperar acceso</h1>
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <Button className="w-full" type="submit">
          Enviar instrucciones
        </Button>
      </form>
      {message ? <p className="mt-4 text-sm text-app-muted">{message}</p> : null}
      <p className="mt-6 text-sm text-app-muted">
        <Link to="/login">Volver al login</Link>
      </p>
    </div>
  );
}
