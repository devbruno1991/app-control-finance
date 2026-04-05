"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { LogoutButton } from "@/features/auth/components/logout-button";
import { cn } from "@/lib/utils";

const menu = [
  { name: "Visão Geral", path: "/dashboard" },
  { name: "Transações", path: "/transactions" },
  { name: "Categorias", path: "/categories" },
  { name: "Cartões de crédito", path: "/cards" },
  { name: "Agenda", path: "/agenda" },
];

function isActive(pathname: string, path: string) {
  if (path === "/account") {
    return pathname === "/account" || pathname.startsWith("/account/");
  }
  return pathname === path;
}

function navLinkClass(active: boolean) {
  return cn(
    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
    active
      ? "bg-white text-black shadow-sm"
      : "text-white/70 hover:text-white hover:bg-white/10",
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1 className="font-bold text-lg">Meu Controle</h1>

        {/* Menu Desktop */}
        <nav className="hidden lg:flex gap-2">
          {menu.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={navLinkClass(isActive(pathname, item.path))}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Lado direito */}
        <div className="hidden lg:flex gap-4 items-center">
          <Link
            href="/account"
            className={navLinkClass(isActive(pathname, "/account"))}
          >
            Minha Conta
          </Link>
          <span className="opacity-50">|</span>
          <LogoutButton className="text-sm font-medium transition-all duration-200 cursor-pointer bg-transparent border-0 p-0 font-inherit text-white/70 hover:text-white">
            Sair
          </LogoutButton>
        </div>

        {/* Botão mobile */}
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div className="lg:hidden flex flex-col gap-2 px-4 pb-4">
          {menu.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={navLinkClass(isActive(pathname, item.path))}
              onClick={() => setOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/account"
            className={navLinkClass(isActive(pathname, "/account"))}
            onClick={() => setOpen(false)}
          >
            Minha Conta
          </Link>
          <LogoutButton
            className={cn(
              navLinkClass(false),
              "w-full text-left",
            )}
            onLogout={() => setOpen(false)}
          >
            Sair
          </LogoutButton>
        </div>
      )}
    </header>
  );
}
