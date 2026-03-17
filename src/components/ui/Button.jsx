export default function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:pointer-events-none";

  const sizes = {
    md: "h-12 px-5 text-sm",
    lg: "h-12 px-6 text-sm sm:h-14 sm:px-7 sm:text-base",
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-brand-500 to-indigo-500 text-white shadow-glow hover:brightness-110",
    secondary:
      "border border-white/12 bg-white/5 text-white hover:bg-white/8",
    ghost: "text-slate-200 hover:text-white hover:bg-white/5",
  };

  return (
    <button
      className={[base, sizes[size], variants[variant], className].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}

