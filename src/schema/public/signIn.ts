import { z } from "zod";

export const signInSchema = z.object({
  email: z
    .string({ error: "Email is required" })
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { error: "Invalid email address" }),
  password: z.string({ error: "Password is required" }),
});

export type SignInSchema = z.infer<typeof signInSchema>;
