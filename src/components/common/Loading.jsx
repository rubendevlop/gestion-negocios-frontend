export default function Loading({ message = "Cargando..." }) {
  return (
    <div className="flex items-center gap-3 text-sm font-medium text-app-muted">
      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-app-accent" />
      {message}
    </div>
  );
}
