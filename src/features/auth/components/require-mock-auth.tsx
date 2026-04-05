"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { isMockAuthenticated } from "@/features/auth/mock-auth-storage";

type RequireMockAuthProps = {
  children: React.ReactNode;
};

/**
 * Garante que rotas “logadas” só renderizem com flag mock no localStorage.
 * Usado no AppShell para não duplicar lógica em cada screen.
 */
export function RequireMockAuth({ children }: RequireMockAuthProps) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (isMockAuthenticated()) {
      setAllowed(true);
      return;
    }
    router.replace("/login");
  }, [router]);

  if (!allowed) {
    return <div className="min-h-[40vh]" aria-busy="true" />;
  }

  return <>{children}</>;
}
