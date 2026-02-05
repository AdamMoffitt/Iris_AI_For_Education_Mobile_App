import type { SignInSchema } from "@/schema/public/signIn";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";

export interface SignInFormProps {
  form: UseFormReturn<SignInSchema>;
  onSubmit: SubmitHandler<SignInSchema>;
}