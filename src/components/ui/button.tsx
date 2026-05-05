import type { ButtonHTMLAttributes, CSSProperties, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "secondary" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantStyles: Record<ButtonVariant, CSSProperties> = {
  primary: { background: "#2563eb", color: "#fff", border: "1px solid #2563eb" },
  secondary: { background: "#fff", color: "#0f172a", border: "1px solid #cbd5e1" },
  danger: { background: "#ef4444", color: "#fff", border: "1px solid #ef4444" },
};

export function Button({
  variant = "primary",
  children,
  style,
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      {...props}
      style={{
        borderRadius: 10,
        padding: "0.6rem 1rem",
        fontWeight: 600,
        cursor: "pointer",
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </button>
  );
}
