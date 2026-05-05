import type { PropsWithChildren } from "react";

export function Card({ children }: PropsWithChildren) {
  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: 14,
        padding: "1rem",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.05)",
      }}
    >
      {children}
    </section>
  );
}
