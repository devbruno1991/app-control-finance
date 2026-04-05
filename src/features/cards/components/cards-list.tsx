import { Pencil, Star, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { CreditCard } from "@/store/use-finance-store";

type CardsListProps = {
  cards: CreditCard[];
  onEditCard: (card: CreditCard) => void;
  onDeleteCard: (card: CreditCard) => void;
  onSetDefaultCard: (card: CreditCard) => void;
};

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const formatBrand = (brand: string) =>
  brand
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

const formatDay = (day: number) => `${String(day).padStart(2, "0")}`;

export function CardsList({ cards, onEditCard, onDeleteCard, onSetDefaultCard }: CardsListProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <section
          key={card.id}
          className="rounded-xl border border-border/60 bg-white p-4 shadow-sm"
        >
          <div className="mb-3 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-slate-900">{card.name}</h3>
              <p className="truncate text-xs text-slate-500">Impresso: {card.printedName}</p>
            </div>

            {card.isDefault ? (
              <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                Padrão
              </span>
            ) : null}
          </div>

          <dl className="space-y-2 text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Bandeira</dt>
              <dd className="font-medium text-slate-800">{formatBrand(card.brand)}</dd>
            </div>

            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Limite</dt>
              <dd className="font-semibold text-slate-900">{formatBRL(card.limit)}</dd>
            </div>

            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Fechamento</dt>
              <dd className="font-medium text-slate-800">Dia {formatDay(card.closingDay)}</dd>
            </div>

            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Vencimento</dt>
              <dd className="font-medium text-slate-800">Dia {formatDay(card.dueDay)}</dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 px-2.5 text-xs"
              onClick={() => onEditCard(card)}
            >
              <Pencil className="mr-1 size-3.5" />
              Editar
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 px-2.5 text-xs"
              onClick={() => onDeleteCard(card)}
            >
              <Trash2 className="mr-1 size-3.5" />
              Excluir
            </Button>

            {!card.isDefault ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 px-2.5 text-xs"
                onClick={() => onSetDefaultCard(card)}
              >
                <Star className="mr-1 size-3.5" />
                Definir padrão
              </Button>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  );
}
