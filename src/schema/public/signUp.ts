import { z } from "zod";

export const signUpSchema = z
  .object({
    first_name: z.string().min(1, { message: "First name is required" }),
    last_name: z.string().min(1, { message: "Last name is required" }),
    email: z
      .string({ message: "Email is required" })
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: "Invalid email address" }),
    role: z
      .enum(["EDUCATOR", "STUDENT"], { message: "Please select a valid role." }),
    password: z
      .string({ message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters long" }),
    confirm_password: z
      .string({ message: "Confirm password is required" })
      .min(8, { message: "Password must be at least 8 characters long" }),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirm_password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Passwords must match",
        path: ["confirm_password"],
      });
    }
  });

export type SignUpSchema = z.infer<typeof signUpSchema>;
