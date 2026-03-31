export type Category = {
  id: string;
  name: string;
  color: string;
};

export const categoriesMock: Category[] = [
  { id: "alimentacao", name: "Alimentação", color: "#ef4444" },
  { id: "cartao-credito", name: "Cartão de crédito", color: "#111827" },
  { id: "casa", name: "Casa", color: "#f97316" },
  { id: "cuidados-pessoais", name: "Cuidados pessoais", color: "#22d3ee" },
  { id: "doacoes", name: "Doações", color: "#06b6d4" },
  { id: "educacao", name: "Educação", color: "#3b82f6" },
  { id: "impostos", name: "Impostos", color: "#6b7280" },
  { id: "investimentos", name: "Investimentos", color: "#52525b" },
  { id: "lazer-entretenimento", name: "Lazer e Entretenimento", color: "#f43f5e" },
  { id: "mercado", name: "Mercado", color: "#4ade80" },
  { id: "outros", name: "Outros", color: "#0f172a" },
  { id: "pets", name: "Pets", color: "#fb923c" },
  { id: "recebimentos", name: "Recebimentos", color: "#22c55e" },
  { id: "receitas", name: "Receitas", color: "#10b981" },
  { id: "saude", name: "Saúde", color: "#eab308" },
  { id: "transporte", name: "Transporte", color: "#0ea5a4" },
  { id: "utilidades", name: "Utilidades", color: "#4ade80" },
  { id: "vestuario", name: "Vestuário", color: "#a855f7" },
  { id: "viagem", name: "Viagem", color: "#60a5fa" },
];
