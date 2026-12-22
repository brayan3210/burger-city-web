"use client";

import { useActionState } from "react";
import { signInAction } from "./actions";
import { ErrorText, Field, PrimaryButton } from "./ui";

export function LoginForm() {
  const [error, action, pending] = useActionState(signInAction, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      <Field label="Correo" name="email" type="email" autoComplete="username" required />
      <Field label="Contraseña" name="password" type="password" autoComplete="current-password" required />
      <ErrorText>{error}</ErrorText>
      <PrimaryButton type="submit" pending={pending} className="w-full">
        Entrar
      </PrimaryButton>
    </form>
  );
}
