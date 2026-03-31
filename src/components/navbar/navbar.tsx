"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menu = [
  { name: "Visão Geral", path: "/dashboard" },
  { name: "Transações", path: "/transactions" },
  { name: "Categorias", path: "/categories" },
  { name: "Cartões de crédito", path: "/cards" },
  { name: "Agenda", path: "/agenda" },
];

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
          {menu.map((item) => {
            const active = pathname === item.path;

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-4 py-2 rounded-md text-sm ${
                  active
                    ? "bg-white text-black"
                    : "hover:bg-gray-800"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Lado direito */}
        <div className="hidden lg:flex gap-4 items-center">
          <span>Minha Conta</span>
          <span className="opacity-50">|</span>
          <span>Sair</span>
        </div>

        {/* Botão mobile */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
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
              className="bg-gray-800 px-4 py-2 rounded"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}