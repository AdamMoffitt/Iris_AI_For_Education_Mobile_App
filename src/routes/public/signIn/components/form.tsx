import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { SignInFormProps } from "@/types/public/signIn";
import { Controller } from "react-hook-form";
import { Link } from "react-router-dom";
import { PUBLIC_PATHS } from "@/config/path";

export const SignInForm = (props: SignInFormProps) => {
  const { form, onSubmit } = props;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-4">
        <FieldGroup>
          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" {...field} type="email" placeholder="Email" />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  {...field}
                  type="password"
                  placeholder="Password"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Field orientation="vertical">
            <Button type="submit">Sign In</Button>
            <p>
              Don&apos;t have an account?{" "}
              <Link to={PUBLIC_PATHS.SIGN_UP}>Create an Account</Link>
            </p>
          </Field>
        </FieldGroup>
      </div>
    </form>
  );
};
