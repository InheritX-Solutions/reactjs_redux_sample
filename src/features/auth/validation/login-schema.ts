import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(3, "Username should have at least 3 characters"),
  password: z.string().min(6, "Password should have at least 6 characters"),
});

export type LoginSchemaValues = z.infer<typeof loginSchema>;
