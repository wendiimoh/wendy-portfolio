function Button({ children, href, variant = "primary", ...props }) {
  const styles = {
    primary: "bg-teal-400 text-slate-950 hover:bg-teal-300 shadow-lg shadow-teal-950/20",
    secondary: "border border-white/15 bg-white/[0.03] text-slate-100 hover:border-teal-300/60 hover:bg-teal-300/10",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${styles[variant] ?? styles.primary}`}
      {...props}
    >
      {children}
    </a>
  );
}

export default Button;