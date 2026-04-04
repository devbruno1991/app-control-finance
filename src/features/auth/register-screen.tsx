"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterScreen() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touched, setTouched] = useState({
    email: false,
    password: false,
    confirmPassword: false,
  });

  const isEmailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()), [email]);

  const passwordChecks = useMemo(
    () => ({
      hasMinLength: password.length >= 8,
      hasLetter: /[A-Za-z]/.test(password),
      hasNumber: /\d/.test(password),
    }),
    [password]
  );

  const isPasswordValid = useMemo(
    () => passwordChecks.hasMinLength && passwordChecks.hasLetter && passwordChecks.hasNumber,
    [passwordChecks]
  );

  const hasPasswordMismatch = useMemo(
    () => confirmPassword.length > 0 && password !== confirmPassword,
    [confirmPassword, password]
  );

  const passwordStrength = useMemo(() => {
    if (password.length === 0) {
      return {
        level: 0,
        label: "",
      };
    }

    let score = 0;
    if (passwordChecks.hasMinLength) score += 1;
    if (passwordChecks.hasLetter) score += 1;
    if (passwordChecks.hasNumber) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) {
      return {
        level: 1,
        label: "Senha fraca",
      };
    }

    if (score <= 4) {
      return {
        level: 2,
        label: "Senha média",
      };
    }

    return {
      level: 3,
      label: "Senha forte",
    };
  }, [password, passwordChecks]);

  const isFormValid = useMemo(
    () =>
      fullName.trim().length > 0 &&
      isEmailValid &&
      isPasswordValid &&
      !hasPasswordMismatch &&
      acceptedTerms,
    [acceptedTerms, fullName, hasPasswordMismatch, isEmailValid, isPasswordValid]
  );

  const shouldShowEmailError = (touched.email || email.length > 0 || isSubmitted) && !isEmailValid;
  const shouldShowPasswordGuidance = touched.password || password.length > 0 || isSubmitted;
  const shouldShowConfirmError =
    (touched.confirmPassword || confirmPassword.length > 0 || isSubmitted) &&
    hasPasswordMismatch;

  const handleFieldBlur = (field: "email" | "password" | "confirmPassword") => {
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
    setTouched({
      email: true,
      password: true,
      confirmPassword: true,
    });

    if (!isFormValid) {
      return;
    }

    router.push("/login");
  };

  return (
    <section className="min-h-screen bg-white">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <div
          className="relative hidden md:order-2 md:block"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0,0,0,0.92), rgba(0,0,0,0.9)), url('/images/register-cover.jpg')",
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
              <h1 className="text-2xl font-semibold text-gray-950">Abra sua conta</h1>
              <p className="text-sm text-gray-600">
                Cadastre-se para ver seu dinheiro com clareza
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="full-name" className="text-sm font-medium text-gray-700">
                    Nome completo
                  </label>
                  <Input
                    id="full-name"
                    type="text"
                    placeholder="Digite o nome conforme seu documento"
                    autoComplete="name"
                    className="h-11 rounded-xl border-gray-300 px-3"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    required
                  />
                </div>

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
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onBlur={() => handleFieldBlur("email")}
                    aria-invalid={shouldShowEmailError}
                    required
                  />
                  {shouldShowEmailError && (
                    <p className="text-xs text-red-600">Digite um e-mail válido</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Senha
                  </label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Crie uma senha"
                    autoComplete="new-password"
                    className="h-11 rounded-xl border-gray-300 px-3"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    onBlur={() => handleFieldBlur("password")}
                    aria-invalid={shouldShowPasswordGuidance && !isPasswordValid}
                    required
                  />
                  <div className="space-y-2 pt-1">
                    {shouldShowPasswordGuidance && (
                      <div className="space-y-2">
                        <div className="grid grid-cols-3 gap-1">
                          <span
                            className={`h-1.5 rounded-full ${
                              passwordStrength.level >= 1 ? "bg-orange-500" : "bg-gray-200"
                            }`}
                          />
                          <span
                            className={`h-1.5 rounded-full ${
                              passwordStrength.level >= 2 ? "bg-yellow-500" : "bg-gray-200"
                            }`}
                          />
                          <span
                            className={`h-1.5 rounded-full ${
                              passwordStrength.level >= 3 ? "bg-green-500" : "bg-gray-200"
                            }`}
                          />
                        </div>
                        {passwordStrength.label && (
                          <p className="text-xs text-gray-600">{passwordStrength.label}</p>
                        )}
                        <p className="mt-1 text-xs text-gray-500">Use letras e números.</p>
                      </div>
                    )}

                    {shouldShowPasswordGuidance && !isPasswordValid && (
                      <p className="text-xs text-red-600">Sua senha precisa atender aos critérios.</p>
                    )}
                  </div>
                </div>

                <div className="mt-2 space-y-1.5">
                  <label htmlFor="confirm-password" className="text-sm font-medium text-gray-700">
                    Confirmar senha
                  </label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirme sua senha"
                    autoComplete="new-password"
                    className="h-11 rounded-xl border-gray-300 px-3"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    onBlur={() => handleFieldBlur("confirmPassword")}
                    aria-invalid={shouldShowConfirmError}
                    required
                  />
                  {shouldShowConfirmError && (
                    <p className="text-xs text-red-600">As senhas devem ser iguais.</p>
                  )}
                </div>

                <div className="flex gap-3 pt-0.5">
                  <input
                    id="accept-terms"
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(event) => setAcceptedTerms(event.target.checked)}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border border-gray-300 bg-white accent-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
                  />
                  <label htmlFor="accept-terms" className="cursor-pointer text-sm leading-snug text-gray-600">
                    Aceito os{" "}
                    <Link
                      href="/termos"
                      className="font-medium text-gray-900 underline underline-offset-2 hover:underline"
                    >
                      Termos de Uso
                    </Link>{" "}
                    e a{" "}
                    <Link
                      href="/privacidade"
                      className="font-medium text-gray-900 underline underline-offset-2 hover:underline"
                    >
                      Política de Privacidade
                    </Link>
                    .
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-11 w-full rounded-xl"
                disabled={!isFormValid}
              >
                Criar conta
              </Button>

              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-gray-200" />
                <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  ou
                </span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="h-11 w-full rounded-xl border-gray-300"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="mr-2 h-4 w-4">
                  <path
                    d="M21.35 11.1H12v2.98h5.38c-.23 1.5-1.88 4.4-5.38 4.4-3.24 0-5.88-2.68-5.88-5.98s2.64-5.98 5.88-5.98c1.85 0 3.09.79 3.8 1.46l2.59-2.5C16.73 3.95 14.55 3 12 3 6.98 3 3 7.03 3 12.5S6.98 22 12 22c6.92 0 8.62-4.86 8.62-7.37 0-.5-.05-.87-.12-1.23Z"
                    fill="currentColor"
                  />
                </svg>
                Continuar com Google
              </Button>

              <p className="text-center text-sm text-gray-600">
                Ja tem uma conta?{" "}
                <Link
                  href="/login"
                  className="font-medium text-gray-900 underline underline-offset-2 hover:underline"
                >
                  Entrar
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
