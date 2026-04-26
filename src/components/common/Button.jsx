import clsx from "clsx";

const variants = {
  primary: "bg-app-accent text-white hover:bg-app-accentDark",
  secondary: "bg-app-text text-white hover:bg-black",
  ghost: "bg-transparent text-app-text hover:bg-app-line/60",
  danger: "bg-app-danger text-white hover:opacity-90"
};

export default function Button({ className, variant = "primary", children, ...props }) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
