export default function PrintLayout({ title, children }) {
  return (
    <div className="mx-auto max-w-[320px] bg-white p-4 text-xs text-black">
      <h1 className="mb-3 text-center text-sm font-bold uppercase">{title}</h1>
      {children}
    </div>
  );
}
