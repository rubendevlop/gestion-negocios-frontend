export default function Select({ label, error, options = [], className = "", ...props }) {
  return (
    <label className="block">
      {label ? <span className="field-label">{label}</span> : null}
      <select className={`field-input ${className}`} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className="mt-2 block text-xs font-medium text-app-danger">{error}</span> : null}
    </label>
  );
}
