import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, style, ...props },
  ref,
) {
  return (
    <label style={{ display: "grid", gap: 6, width: "100%" }}>
      {label ? <span style={{ fontSize: 14, color: "#334155" }}>{label}</span> : null}
      <input
        ref={ref}
        {...props}
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: 10,
          padding: "0.65rem 0.75rem",
          outline: "none",
          ...style,
        }}
      />
      {error ? <span style={{ color: "#dc2626", fontSize: 12 }}>{error}</span> : null}
    </label>
  );
});
