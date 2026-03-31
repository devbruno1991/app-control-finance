"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Category } from "@/shared/mock-data/categories";

import type { TransactionItem } from "../transactions-data";
import TransactionForm from "./transaction-form";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: Category[];
  initialItem?: TransactionItem | null;
  onSubmit: (payload: Omit<TransactionItem, "id">) => void;
};

export default function TransactionModal({
  open,
  onOpenChange,
  categories,
  initialItem = null,
  onSubmit,
}: Props) {
  const [formKey, setFormKey] = useState(0);
  const isEditing = Boolean(initialItem);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) {
          setFormKey((k) => k + 1);
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar Transação" : "Adicionar Nova Transação"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Atualize os dados da transação selecionada."
              : "Cadastre uma entrada ou saída financeira."}
          </DialogDescription>
        </DialogHeader>

        <TransactionForm
          key={formKey}
          categories={categories}
          initialItem={initialItem}
          submitLabel={isEditing ? "Salvar Alterações" : "Salvar Transação"}
          onCancel={() => onOpenChange(false)}
          onSaved={(payload) => {
            onSubmit(payload);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
