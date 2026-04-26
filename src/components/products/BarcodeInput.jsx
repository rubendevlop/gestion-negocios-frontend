import Input from "../common/Input.jsx";

export default function BarcodeInput({ value, onChange, onSubmit }) {
  return (
    <form
      className="panel-muted flex items-end gap-3 p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.();
      }}
    >
      <div className="flex-1">
        <Input label="Scanner / codigo" value={value} onChange={(event) => onChange(event.target.value)} />
      </div>
      <button className="rounded-2xl bg-app-text px-4 py-3 text-sm font-semibold text-white" type="submit">
        Buscar
      </button>
    </form>
  );
}
