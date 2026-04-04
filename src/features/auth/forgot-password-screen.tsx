"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordScreen() {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/login");
  };

  return (
    <section className="min-h-screen bg-white">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <div
          className="relative hidden md:order-2 md:block"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0,0,0,0.92), rgba(0,0,0,0.9)), url('/images/login-cover.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 flex h-full items-end p-10">
            <p className="max-w-sm text-sm leading-relaxed text-white/85">
             
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-10 sm:px-8 md:order-1">
          <div className="w-full max-w-[440px] space-y-7">
            <div className="space-y-2">
              <p className="text-base font-semibold text-gray-900"></p>
              <h1 className="text-2xl font-semibold text-gray-950">Redefinir senha</h1>
              <p className="text-sm text-gray-600">
              Por segurança, precisamos que você nos confirme alguns dados pessoais.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    E-mail
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Digite seu e-mail"
                    autoComplete="email"
                    className="h-11 rounded-xl border-gray-300 px-3"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="birth-date" className="text-sm font-medium text-gray-700">
                    Data de nascimento
                  </label>
                  <Input
                    id="birth-date"
                    type="text"
                    placeholder="DD/MM/AAAA"
                    inputMode="numeric"
                    autoComplete="bday"
                    className="h-11 rounded-xl border-gray-300 px-3"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Button
                  asChild
                  type="button"
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-xl border-gray-300"
                >
                  <Link href="/login">Cancelar</Link>
                </Button>

                <Button type="submit" size="lg" className="h-11 rounded-xl">
                  Continuar
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
