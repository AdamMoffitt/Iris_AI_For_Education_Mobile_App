import { signInSchema, type SignInSchema } from "@/schema/public/signIn";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SignInForm } from "./components/form";
import signInImage from "@/assets/images/auth.webp";
import { signIn } from "@/services/public/signIn";
import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "@/store";
import { setAuthState } from "@/store/slices/auth";
import { useNavigate } from "react-router-dom";
import { PROTECTED_PATHS } from "@/config/path";

export const SignIn = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const form = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
  });

  const signinMutation = useMutation({
    mutationFn: signIn,
  });

  const onSubmit = async (data: SignInSchema) => {
    try {
      const response = await signinMutation.mutateAsync(data);
      dispatch(setAuthState(response.content));
      navigate(PROTECTED_PATHS.DASHBOARD);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-dvh">
      <div className="p-10 flex flex-col justify-center 2xl:w-2/3 2xl:mx-auto gap-y-8">
        <div>
          <h2>Sign In</h2>
          <p className="text-muted-foreground">
            Please sign in to your account.
          </p>
        </div>
        <SignInForm form={form} onSubmit={onSubmit} />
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
          src={signInImage}
          alt="Sign In"
          className="w-full max-h-screen object-cover"
        />
      </div>
    </div>
  );
};
