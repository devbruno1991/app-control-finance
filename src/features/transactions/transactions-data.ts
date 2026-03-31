import { format, isValid, parseISO } from "date-fns";

export type TransactionStatus = "Pago" | "Recebido" | "A pagar" | "A receber";

export type TransactionItem = {
  id: string;
  description: string;
  amount: number;
  categoryId: string;
  type: "Entrada" | "Saida";
  status: TransactionStatus;
  /** ISO date string (yyyy-MM-dd) */
  date: string;
};

export const transactionsData: TransactionItem[] = [
  {
    id: "seed-1",
    description: "Mercado Extra",
    amount: 320.5,
    categoryId: "alimentacao",
    type: "Saida",
    status: "Pago",
    date: "2026-03-10",
  },
  {
    id: "seed-2",
    description: "Salario",
    amount: 4500,
    categoryId: "receitas",
    type: "Entrada",
    status: "Recebido",
    date: "2026-03-05",
  },
  {
    id: "seed-3",
    description: "Conta de Luz",
    amount: 180.9,
    categoryId: "utilidades",
    type: "Saida",
    status: "A pagar",
    date: "2026-03-15",
  },
  {
    id: "seed-4",
    description: "Freelance",
    amount: 1200,
    categoryId: "receitas",
    type: "Entrada",
    status: "A receber",
    date: "2026-03-20",
  },
];

export function formatTransactionDateDisplay(isoDate: string): string {
  const parsed = parseISO(isoDate);
  return isValid(parsed) ? format(parsed, "dd/MM/yyyy") : isoDate;
}
