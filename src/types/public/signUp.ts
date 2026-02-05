import type { SignUpSchema } from "@/schema/public/signUp";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";

export interface SignUpFormProps {
  form: UseFormReturn<SignUpSchema>;
  onSubmit: SubmitHandler<SignUpSchema>;
}
