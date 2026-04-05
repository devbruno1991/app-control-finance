"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isMockAuthenticated, setMockAuthenticated } from "@/features/auth/mock-auth-storage";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateLoginForm(email: string, password: string) {
  const errors: { email?: string; password?: string } = {};
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    errors.email = "Informe seu e-mail.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Digite um e-mail válido.";
  }

  if (password.length < 6) {
    errors.password = "A senha deve ter no mínimo 6 caracteres.";
  }

  return errors;
}

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isMockAuthenticated()) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateLoginForm(email, password);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setMockAuthenticated();
    setIsSubmitting(true);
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

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="voce@empresa.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="h-11 rounded-xl border-gray-300 px-3"
                  />
                  {fieldErrors.email ? (
                    <p className="text-xs text-red-600">{fieldErrors.email}</p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Senha
                  </label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) {
                        setFieldErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.password)}
                    className="h-11 rounded-xl border-gray-300 px-3"
                  />
                  {fieldErrors.password ? (
                    <p className="text-xs text-red-600">{fieldErrors.password}</p>
                  ) : null}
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

              <Button
                type="submit"
                size="lg"
                className="h-11 w-full rounded-xl"
                disabled={isSubmitting}
              >
                Entrar
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
