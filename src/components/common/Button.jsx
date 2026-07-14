function Button({
  children,
  href,
  variant = "primary",
  target = "_self",
}) {
  const base =
    "px-6 py-3 rounded-xl font-semibold transition-all duration-300 inline-flex items-center justify-center";

  const styles = {
    primary:
      "bg-sky-500 hover:bg-sky-600 text-white",

    secondary:
      "border border-sky-500 hover:bg-sky-500 text-white",
  };

  return (
    <a
      href={href}
      target={target}
      rel="noreferrer"
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </a>
  );
}

export default Button;