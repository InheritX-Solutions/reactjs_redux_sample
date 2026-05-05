import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { loginSchema, type LoginSchemaValues } from "@/features/auth/validation/login-schema";
import { ROUTE_PATHS } from "@/routes/paths";

export default function LoginPage() {
  const { isAuthenticated, login, status, error } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  if (isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.todos} replace />;
  }

  return (
    <Card>
      <h2 style={{ marginTop: 0 }}>Sign in</h2>
      <p style={{ color: "#64748b", marginTop: 0 }}>Demo credentials: admin / admin123</p>
      <form
        onSubmit={handleSubmit(async (values) => {
          await login(values);
        })}
        style={{ display: "grid", gap: 12, minWidth: 320 }}
      >
        <Input label="Username" error={errors.username?.message} {...register("username")} />
        <Input
          label="Password"
          error={errors.password?.message}
          type="password"
          {...register("password")}
        />
        {error ? <p style={{ color: "#b91c1c", margin: 0 }}>{error}</p> : null}
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </Card>
  );
}
