"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { Category } from "@/features/categories/categories-data";

import type { TransactionItem, TransactionStatus } from "../transactions-data";

const selectClassName =
  "flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-300";

type FormErrors = Partial<
  Record<"description" | "amount" | "categoryId" | "type" | "status" | "date", string>
>;

type Props = {
  categories: Category[];
  initialItem?: TransactionItem | null;
  submitLabel?: string;
  onCancel: () => void;
  onSaved: (item: Omit<TransactionItem, "id">) => void;
};

const todayIso = () => new Date().toISOString().slice(0, 10);

function normalizeType(raw: string): "Entrada" | "Saida" {
  return raw === "Entrada" ? "Entrada" : "Saida";
}

function parseAmountInput(raw: string): number {
  const value = raw.trim();
  if (!value) return Number.NaN;

  if (value.includes(",") && value.includes(".")) {
    return Number.parseFloat(value.replace(/\./g, "").replace(",", "."));
  }

  if (value.includes(",")) {
    return Number.parseFloat(value.replace(",", "."));
  }

  return Number.parseFloat(value);
}

export default function TransactionForm({
  categories,
  initialItem = null,
  submitLabel = "Salvar Transação",
  onCancel,
  onSaved,
}: Props) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState(() => categories[0]?.id ?? "");
  const [type, setType] = useState<"Entrada" | "Saida">("Saida");
  const [status, setStatus] = useState<TransactionStatus>("Pago");
  const [date, setDate] = useState(todayIso);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (categories.length > 0 && !categories.some((c) => c.id === categoryId)) {
      setCategoryId(categories[0].id);
    }
  }, [categories, categoryId]);

  useEffect(() => {
    if (!initialItem) {
      setDescription("");
      setAmount("");
      setCategoryId(categories[0]?.id ?? "");
      setType("Saida");
      setStatus("Pago");
      setDate(todayIso());
      setErrors({});
      return;
    }

    setDescription(initialItem.description);
    setAmount(String(initialItem.amount));
    setCategoryId(initialItem.categoryId);
    setType(initialItem.type);
    setStatus(initialItem.status);
    setDate(initialItem.date);
    setErrors({});
  }, [categories, initialItem]);

  const handleTypeChange = (nextRaw: string) => {
    const next = normalizeType(nextRaw);
    setType(next);
    setStatus(next === "Entrada" ? "Recebido" : "Pago");
    setErrors((prev) => ({ ...prev, type: undefined, status: undefined }));
  };

  const statusOptions: TransactionStatus[] =
    type === "Entrada" ? ["Recebido", "A receber"] : ["Pago", "A pagar"];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    const trimmedDescription = description.trim();
    if (!trimmedDescription) {
      nextErrors.description = "Informe uma descrição.";
    }

    const amountNum = parseAmountInput(amount);
    if (!amount || !Number.isFinite(amountNum) || amountNum <= 0) {
      nextErrors.amount = "Informe um valor maior que zero.";
    }

    if (!categoryId) {
      nextErrors.categoryId = "Selecione uma categoria.";
    }

    if (!date) {
      nextErrors.date = "Informe a data.";
    }

    if (!statusOptions.includes(status)) {
      nextErrors.status = "Selecione um status válido para o tipo escolhido.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    onSaved({
      description: trimmedDescription,
      amount: amountNum,
      categoryId,
      type,
      status,
      date,
    });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-1.5">
        <label htmlFor="tx-description" className="text-sm font-medium text-slate-700">
          Descrição
        </label>
        <Input
          id="tx-description"
          type="text"
          placeholder="Ex: Mercado Extra"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            setErrors((prev) => ({ ...prev, description: undefined }));
          }}
          aria-invalid={Boolean(errors.description)}
          className="border-slate-200 bg-white"
        />
        {errors.description && (
          <p className="text-xs text-red-600">{errors.description}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="tx-amount" className="text-sm font-medium text-slate-700">
          Valor
        </label>
        <Input
          id="tx-amount"
          type="number"
          inputMode="decimal"
          min={0.01}
          step={0.01}
          placeholder="R$ 0,00"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setErrors((prev) => ({ ...prev, amount: undefined }));
          }}
          aria-invalid={Boolean(errors.amount)}
          className="border-slate-200 bg-white [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {errors.amount && <p className="text-xs text-red-600">{errors.amount}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="tx-category" className="text-sm font-medium text-slate-700">
          Categoria
        </label>
        <select
          id="tx-category"
          className={selectClassName}
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            setErrors((prev) => ({ ...prev, categoryId: undefined }));
          }}
          aria-invalid={Boolean(errors.categoryId)}
        >
          {categories.length === 0 ? (
            <option value="">Nenhuma categoria disponível</option>
          ) : (
            categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))
          )}
        </select>
        {errors.categoryId && (
          <p className="text-xs text-red-600">{errors.categoryId}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <span className="text-sm font-medium text-slate-700">Tipo</span>
        <div className="flex flex-wrap gap-3">
          {(["Entrada", "Saida"] as const).map((opt) => (
            <label key={opt} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                name="tx-type"
                checked={type === opt}
                onChange={() => handleTypeChange(opt)}
                className="size-3.5 accent-slate-900"
              />
              {opt === "Saida" ? "Saída" : "Entrada"}
            </label>
          ))}
        </div>
        {errors.type && <p className="text-xs text-red-600">{errors.type}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="tx-status" className="text-sm font-medium text-slate-700">
          Status
        </label>
        <select
          id="tx-status"
          className={selectClassName}
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as TransactionStatus);
            setErrors((prev) => ({ ...prev, status: undefined }));
          }}
          aria-invalid={Boolean(errors.status)}
        >
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.status && <p className="text-xs text-red-600">{errors.status}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="tx-date" className="text-sm font-medium text-slate-700">
          Data
        </label>
        <Input
          id="tx-date"
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setErrors((prev) => ({ ...prev, date: undefined }));
          }}
          aria-invalid={Boolean(errors.date)}
          className="border-slate-200 bg-white"
        />
        {errors.date && <p className="text-xs text-red-600">{errors.date}</p>}
      </div>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={categories.length === 0}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
