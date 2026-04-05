"use client";

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { MessageCircle } from "lucide-react";

type AgendaDayDetailsCardProps = {
  selectedDate: Date;
};

export function AgendaDayDetailsCard({ selectedDate }: AgendaDayDetailsCardProps) {
  const title = format(selectedDate, "d 'de' MMMM", { locale: ptBR });

  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">{title}</h2>
      <p className="mt-3 text-sm text-slate-500">Nenhum evento neste dia</p>

      <div className="mt-6 flex gap-3 rounded-lg border border-emerald-500/20 bg-emerald-50/80 p-4">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm"
          aria-hidden
        >
          <MessageCircle className="size-5" strokeWidth={2} />
        </span>
        <p className="text-sm leading-relaxed text-slate-700">
          Converse com seu assessor para criar, excluir e editar eventos
        </p>
      </div>
    </section>
  );
}
