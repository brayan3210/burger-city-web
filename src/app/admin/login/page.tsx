import Image from "next/image";
import { LoginForm } from "@/features/admin/login-form";

export default function LoginPage() {
  return (
    <main className="wood grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-char p-8">
        <Image src="/brand/logo.png" alt="Burger City" width={96} height={96} className="mx-auto h-24 w-24" priority />
        <h1 className="mt-4 text-center font-display text-2xl uppercase text-gold">Panel del local</h1>
        <LoginForm />
      </div>
    </main>
  );
}
