"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function AgendaToggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        checked ? "bg-slate-900" : "bg-muted"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 size-6 rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-5.5" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

export default function IntegrationsTab() {
  const [enabled, setEnabled] = useState(false);

  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-lg font-semibold text-slate-800">Integração Google Agenda (Beta)</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Conecte a sua agenda do Google para que os compromissos da sua agenda sejam recebidos no
        MeuControle.com. Você pode conectar quantos e-mails quiser.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-slate-800">Ativar integração com Google Agenda</p>
        <AgendaToggle checked={enabled} onChange={setEnabled} />
      </div>

      {enabled && (
        <div className="mt-6 space-y-4 rounded-xl border border-dashed border-border/80 bg-muted/20 p-6 text-center">
          <p className="text-sm text-muted-foreground">
            Você ainda não conectou nenhuma conta do Google Agenda.
          </p>
          <Button type="button" variant="outline">
            Conectar ao Google Agenda
          </Button>
        </div>
      )}
    </section>
  );
}
