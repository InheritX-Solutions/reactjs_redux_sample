interface ErrorStateProps {
  title: string;
  description: string;
}

export function ErrorState({ title, description }: ErrorStateProps) {
  return (
    <div style={{ textAlign: "center", padding: "2rem", color: "#b91c1c" }}>
      <h3 style={{ marginBottom: 8 }}>{title}</h3>
      <p style={{ margin: 0, color: "#7f1d1d" }}>{description}</p>
    </div>
  );
}
