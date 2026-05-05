interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
      <h3 style={{ marginBottom: 8, color: "#334155" }}>{title}</h3>
      <p style={{ margin: 0 }}>{description}</p>
    </div>
  );
}
