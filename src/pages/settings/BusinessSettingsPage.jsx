import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Input from "../../components/common/Input.jsx";
import { businessApi } from "../../api/businessApi.js";
import { useBusinessStore } from "../../stores/businessStore.js";

export default function BusinessSettingsPage() {
  const businessSettings = useBusinessStore((state) => state.businessSettings);
  const setBusinessSettings = useBusinessStore((state) => state.setBusinessSettings);
  const [formState, setFormState] = useState({
    commercialName: "",
    phone: "",
    email: ""
  });

  useEffect(() => {
    const loadBusiness = async () => {
      const response = await businessApi.getCurrent();
      setBusinessSettings(response);
    };

    if (!businessSettings) {
      loadBusiness();
    }
  }, [businessSettings, setBusinessSettings]);

  useEffect(() => {
    if (businessSettings) {
      setFormState({
        commercialName: businessSettings.commercialName || "",
        phone: businessSettings.phone || "",
        email: businessSettings.email || ""
      });
    }
  }, [businessSettings]);

  const handleChange = (fieldName) => (event) =>
    setFormState((currentState) => ({
      ...currentState,
      [fieldName]: event.target.value
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const updatedBusiness = await businessApi.updateCurrent(formState);
    setBusinessSettings(updatedBusiness);
  };

  return (
    <div className="panel max-w-3xl p-6">
      <div className="mb-6">
        <h1 className="section-title">Configuracion del negocio</h1>
        <p className="mt-1 text-sm text-app-muted">Datos generales, branding y contacto del comercio.</p>
      </div>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <Input label="Nombre comercial" onChange={handleChange("commercialName")} value={formState.commercialName} />
        <Input label="Telefono" onChange={handleChange("phone")} value={formState.phone} />
        <div className="md:col-span-2">
          <Input label="Email" onChange={handleChange("email")} value={formState.email} />
        </div>
        <div className="md:col-span-2">
          <Button type="submit">Guardar configuracion</Button>
        </div>
      </form>
    </div>
  );
}
