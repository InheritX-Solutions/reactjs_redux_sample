import type { LoginPayload, User } from "@/features/auth/types/auth-types";

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginRequest(payload: LoginPayload): Promise<{ token: string; user: User }> {
  await wait();

  if (payload.username === "admin" && payload.password === "admin123") {
    return {
      token: "mock-token-admin",
      user: { id: "u-1", username: payload.username },
    };
  }

  throw new Error("Invalid credentials. Use admin / admin123 for demo access.");
}
