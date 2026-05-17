import clsx from "clsx";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  onClick,
  type = "button",
  className,
  href,
  target,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:opacity-40 disabled:pointer-events-none select-none";

  const variants = {
    // Sólido dorado — acción principal
    primary:
      "bg-[var(--primary)] text-[var(--black)] rounded-[4px] border border-[var(--primary)] hover:brightness-110 active:brightness-95 shadow-[0_0_12px_0_rgba(220,196,140,0.15)]",

    // Contorno dorado — acción secundaria
    secondary:
      "bg-transparent text-[var(--primary)] rounded-[4px] border border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--black)] active:brightness-95",

    // Superficie glassmórfica — acción terciaria / neutral
    ghost:
      "bg-[rgba(76,89,88,0.4)] text-[var(--primary)] rounded-[4px] border border-[rgba(76,89,88,0.8)] backdrop-blur-md hover:bg-[rgba(76,89,88,0.65)] active:brightness-95",

    // Teal — estado activo, confirmación, hotspot
    accent:
      "bg-[var(--mainNegative)] text-[var(--black)] rounded-[4px] border border-[var(--mainNegative)] hover:brightness-110 active:brightness-95 shadow-[0_0_12px_0_rgba(98,217,209,0.2)]",

    // Contorno teal
    outline:
      "bg-transparent text-[var(--primary)] rounded-[4px] border border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--black)] active:brightness-95",

    // Pill — para chips / status (usa fullWidth=false siempre)
    pill:
      "bg-[var(--secondary)] text-[var(--primary)] rounded-full border border-[rgba(220,196,140,0.2)] hover:border-[var(--primary)] hover:brightness-110 active:brightness-95",

    // Destructivo
    danger:
      "bg-transparent text-[#ffb4ab] rounded-[4px] border border-[#ffb4ab] hover:bg-[#93000a] hover:text-[#ffdad6] hover:border-[#93000a] active:brightness-95",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  const classes = clsx(
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}