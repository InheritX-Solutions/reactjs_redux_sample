import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem 1rem",
      }}
    >
      <Outlet />
    </main>
  );
}
