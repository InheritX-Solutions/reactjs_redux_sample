import type { PropsWithChildren } from "react";

interface FormFieldProps extends PropsWithChildren {
  label: string;
  error?: string;
}

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <label style={{ fontSize: 14, color: "#334155" }}>{label}</label>
      {children}
      {error ? <small style={{ color: "#dc2626" }}>{error}</small> : null}
    </div>
  );
}
