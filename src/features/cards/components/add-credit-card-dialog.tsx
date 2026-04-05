"use client";

import type { FormEvent } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { type CreditCard, useFinanceStore } from "@/store/use-finance-store";

type AddCreditCardDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "create" | "edit";
  initialCard?: CreditCard | null;
};

const parseCurrencyInput = (value: string): number => {
  const normalized = value.trim().replace(/\./g, "").replace(",", ".");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
};

const parseDayInput = (value: string): number => {
  const parsed = Number.parseInt(value.trim(), 10);

  if (!Number.isFinite(parsed)) return 1;

  return Math.min(31, Math.max(1, parsed));
};

export function AddCreditCardDialog({
  open,
  onOpenChange,
  mode = "create",
  initialCard = null,
}: AddCreditCardDialogProps) {
  const addCard = useFinanceStore((state) => state.addCard);
  const updateCard = useFinanceStore((state) => state.updateCard);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("cardName") ?? "").trim();
    const printedNameValue = String(formData.get("printedName") ?? "").trim();
    const brand = String(formData.get("brand") ?? "").trim();
    const limit = parseCurrencyInput(String(formData.get("limit") ?? ""));
    const closingDay = parseDayInput(String(formData.get("closingDay") ?? ""));
    const dueDay = parseDayInput(String(formData.get("dueDay") ?? ""));
    const isDefault = formData.get("defaultCard") === "on";

    if (!name || !brand) {
      return;
    }

    const payload = {
      name,
      printedName: printedNameValue || name,
      brand,
      limit,
      closingDay,
      dueDay,
      isDefault,
    };

    if (mode === "edit" && initialCard) {
      updateCard(initialCard.id, payload);
    } else {
      addCard(payload);
    }

    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
        <DialogHeader className="space-y-1 border-b border-border/60 px-4 py-4 pr-14 text-left">
          <DialogTitle className="text-base font-semibold text-slate-900">
            {mode === "edit" ? "Editar Cartão de Crédito" : "Adicionar Cartão de Crédito"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Formulário para {mode === "edit" ? "editar" : "cadastrar"} um cartão de crédito.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 px-4 py-4">
          <div className="space-y-1.5">
            <label htmlFor="card-name" className="text-sm font-medium text-slate-700">
              Nome do Cartão
            </label>
            <Input
              id="card-name"
              name="cardName"
              type="text"
              placeholder="Ex.: Nubank Mastercard"
              autoComplete="off"
              className="h-10 rounded-lg"
              defaultValue={initialCard?.name ?? ""}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="card-printed-name" className="text-sm font-medium text-slate-700">
              Nome impresso no Cartão
            </label>
            <Input
              id="card-printed-name"
              name="printedName"
              type="text"
              placeholder="Como aparece no cartão"
              autoComplete="off"
              className="h-10 rounded-lg"
              defaultValue={initialCard?.printedName ?? ""}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="card-brand" className="text-sm font-medium text-slate-700">
              Bandeira
            </label>
            <select
              id="card-brand"
              name="brand"
              defaultValue={initialCard?.brand ?? ""}
              className={cn(
                "h-10 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm text-foreground outline-none transition-colors",
                "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                "dark:bg-input/30",
              )}
            >
              <option value="" disabled>
                Selecione
              </option>
              <option value="visa">Visa</option>
              <option value="mastercard">Mastercard</option>
              <option value="elo">Elo</option>
              <option value="american-express">American Express</option>
              <option value="hipercard">Hipercard</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="card-limit" className="text-sm font-medium text-slate-700">
              Limite do Cartão (R$)
            </label>
            <Input
              id="card-limit"
              name="limit"
              type="text"
              inputMode="decimal"
              placeholder="0,00"
              autoComplete="off"
              className="h-10 rounded-lg"
              defaultValue={initialCard ? String(initialCard.limit).replace(".", ",") : ""}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="card-closing-day" className="text-sm font-medium text-slate-700">
              Dia de Fechamento da Fatura
            </label>
            <Input
              id="card-closing-day"
              name="closingDay"
              type="text"
              inputMode="numeric"
              placeholder="Ex.: 10"
              autoComplete="off"
              className="h-10 rounded-lg"
              defaultValue={initialCard?.closingDay ?? ""}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="card-due-day" className="text-sm font-medium text-slate-700">
              Dia de vencimento da fatura
            </label>
            <Input
              id="card-due-day"
              name="dueDay"
              type="text"
              inputMode="numeric"
              placeholder="Ex.: 17"
              autoComplete="off"
              className="h-10 rounded-lg"
              defaultValue={initialCard?.dueDay ?? ""}
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              name="defaultCard"
              className="mt-0.5 size-4 shrink-0 rounded border border-input accent-foreground"
              defaultChecked={initialCard?.isDefault ?? false}
            />
            <span className="leading-snug">Definir como cartão padrão</span>
          </label>

          <Button
            type="submit"
            variant="default"
            size="lg"
            className="h-auto w-full rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm"
          >
            {mode === "edit" ? "Salvar Alterações" : "Salvar Cartão"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
