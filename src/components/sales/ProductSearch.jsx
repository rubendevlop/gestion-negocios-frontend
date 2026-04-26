import Input from "../common/Input.jsx";

export default function ProductSearch({ value, onChange }) {
  return (
    <div className="panel-muted p-4">
      <Input
        label="Buscar producto"
        placeholder="Nombre, codigo interno o codigo de barras"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
