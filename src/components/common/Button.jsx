function Button({
  children,
  href,
  variant = "primary",
}) {
  const styles = {
    primary:
      "bg-sky-500 hover:bg-sky-400 text-slate-950",

    secondary:
      "border border-slate-600 hover:border-sky-500 hover:bg-slate-900",
  };

  return (
    <a
      href={href}
      className={`
        inline-flex
        items-center
        justify-center
        rounded-2xl
        px-7
        py-4
        font-semibold
        transition-all
        duration-300
        hover:-translate-y-1
        ${styles[variant]}
      `}
    >
      {children}
    </a>
  );
}

export default Button;