"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginScreen() {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/dashboard");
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
          <div className="w-full max-w-[400px] space-y-7">
            <div className="space-y-2">
              <p className="text-base font-semibold text-gray-900"></p>
              <h1 className="text-2xl font-semibold text-gray-950">Boas-vindas!</h1>
              <p className="text-sm text-gray-600">
                Ainda não tem uma conta?{" "}
                <Link
                  href="/register"
                  className="font-medium text-gray-900 underline underline-offset-2 decoration-gray-900/70 transition-all duration-200 hover:text-black hover:decoration-gray-900 hover:underline-offset-4"
                >
                  Abrir uma conta agora
                </Link>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="voce@empresa.com"
                    autoComplete="email"
                    className="h-11 rounded-xl border-gray-300 px-3"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Senha
                  </label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
                    className="h-11 rounded-xl border-gray-300 px-3"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-gray-700 underline underline-offset-2 decoration-gray-700/70 transition-all duration-200 hover:text-gray-900 hover:decoration-gray-900 hover:underline-offset-4"
                >
                  Esqueceu sua senha
                </Link>
              </div>

              <Button type="submit" size="lg" className="h-11 w-full rounded-xl">
                Entrar
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
