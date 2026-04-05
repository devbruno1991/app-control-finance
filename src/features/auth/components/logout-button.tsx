"use client";

import { useRouter } from "next/navigation";

import { clearMockAuthenticated } from "@/features/auth/mock-auth-storage";

type LogoutButtonProps = {
  className?: string;
  children?: React.ReactNode;
  /** Ex.: fechar menu mobile após sair */
  onLogout?: () => void;
};

export function LogoutButton({
  className,
  children = "Sair",
  onLogout,
}: LogoutButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    clearMockAuthenticated();
    onLogout?.();
    router.replace("/login");
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
