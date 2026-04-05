"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { AddCreditCardDialog } from "./components/add-credit-card-dialog";
import { CardsEmptyState } from "./components/cards-empty-state";
import { CardsSummary } from "./components/cards-summary";

export default function CardsScreen() {
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);

  return (
    <div className="space-y-4 md:space-y-5">
      <header className="space-y-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Cartões de crédito (Beta)
          </h1>
          <p className="max-w-2xl text-sm text-slate-500">
          Cadastre um cartão para organizar limites e despesas com mais clareza.
          </p>
        </div>
        <Button
          type="button"
          variant="default"
          size="lg"
          className="h-auto w-full rounded-lg px-4 py-2 text-sm font-medium shadow-sm sm:w-auto"
          onClick={() => setIsAddCardOpen(true)}
        >
          + Adicionar novo cartão
        </Button>
      </header>

      <div className="space-y-4 md:space-y-5">
        <CardsSummary />
        <CardsEmptyState />
      </div>

      <AddCreditCardDialog open={isAddCardOpen} onOpenChange={setIsAddCardOpen} />
    </div>
  );
}
