"use client";

import { useState } from "react";
import { BarChart3, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const benefits = [
  "Perguntas para seu Assessor IA",
  "Dashboard para acompanhamento",
  "Controle de transações",
  "Saldo e fluxo de caixa",
  "Lembretes diários",
  "Agenda integrada",
  "Ajuda com mensagens",
];

export default function PlanTab() {
  const [cycle, setCycle] = useState<"mensal" | "anual">("mensal");

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-border/60 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-lg font-semibold text-slate-800">Gerenciar Assinatura</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">Escolha o plano ideal para você.</p>

          <div
            className="mt-6 inline-flex rounded-full bg-muted p-1"
            role="group"
            aria-label="Ciclo de cobrança"
          >
            {(["mensal", "anual"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCycle(key)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-200",
                  cycle === key
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-muted-foreground hover:text-slate-800"
                )}
              >
                {key === "mensal" ? "Mensal" : "Anual"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border/60 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
            <BarChart3 className="size-4 text-emerald-600" aria-hidden />
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
              Meu Assessor - Completo
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">Acesso total às funcionalidades</p>
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {benefits.map((line) => (
            <li key={line} className="flex items-start gap-2.5 text-sm text-slate-700">
              <Check
                className="mt-0.5 size-4 shrink-0 text-green-600"
                strokeWidth={2.5}
                aria-hidden
              />
              <span className="leading-snug">{line}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-2xl font-semibold tabular-nums text-slate-900">
            R$ 29,90
            <span className="text-sm font-normal text-muted-foreground">
              {" "}
              /{cycle === "mensal" ? "mês" : "ano"}
            </span>
          </p>
          <Button
            type="button"
            variant="default"
            className="h-11 w-full rounded-xl px-6 sm:w-auto"
          >
            Assinar plano
          </Button>
        </div>
      </section>
    </div>
  );
}
