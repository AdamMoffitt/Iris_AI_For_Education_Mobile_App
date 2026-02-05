import { signUpSchema, type SignUpSchema } from "@/schema/public/signUp";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SignUpForm } from "./components/form";
import signUpImage from "@/assets/images/auth.webp";
import { signUp } from "@/services/public/signUp";
import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "@/store";
import { setAuthState } from "@/store/slices/auth";
import { useNavigate } from "react-router-dom";
import { PROTECTED_PATHS } from "@/config/path";

export const SignUp = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const form = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      role: "EDUCATOR",
      password: "",
      confirm_password: "",
    },
  });

  const signUpMutation = useMutation({
    mutationFn: signUp,
  });

  const onSubmit = async (data: SignUpSchema) => {
    try {
      const response = await signUpMutation.mutateAsync(data);
      dispatch(setAuthState(response.content));
      navigate(PROTECTED_PATHS.DASHBOARD);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-dvh">
      <div className="p-10 flex flex-col justify-center 2xl:w-4/5 2xl:mx-auto gap-y-8">
        <div>
          <h2>Sign Up</h2>
          <p className="text-muted-foreground">
            Create an account to get started with Iris for Education.
          </p>
        </div>
        <SignUpForm form={form} onSubmit={onSubmit} />
        <div className="flex flex-col justify-end mt-6">
          <a
            href="https://irisai.app/policies"
            target="_blank"
            className="text-center text-foreground! inline"
          >
            Terms, Conditions & Privacy Policy
          </a>
        </div>
      </div>
      <div className="hidden md:block">
        <img
          src={signUpImage}
          alt="Sign Up"
          className="w-full max-h-screen object-cover"
        />
      </div>
    </div>
  );
};
