import TransactionStatusBadge from "./transaction-status-badge";
import { categoriesMock } from "@/shared/mock-data/categories";
import {
  formatTransactionDateDisplay,
  type TransactionItem,
} from "@/features/transactions/transactions-data";

const fallbackCategory = {
  name: "Sem categoria",
  color: "#94a3b8",
};

type Props = {
  data: TransactionItem[];
  page: number;
  totalPages: number;
  totalItems: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onEdit: (item: TransactionItem) => void;
  onDelete: (item: TransactionItem) => void;
};

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const categoriesById = new Map(categoriesMock.map((category) => [category.id, category]));

export default function TransactionsTable({
  data,
  page,
  totalPages,
  totalItems,
  onPrevPage,
  onNextPage,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-slate-50">
            <tr className="text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-4 py-3">Descrição</th>
              <th className="px-4 py-3">Valor</th>
              <th className="px-4 py-3">Categoria</th>
              <th className="px-4 py-3">Tipo</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="h-14 border-t border-slate-100 px-4 py-3 text-center text-xs text-slate-400"
                >
                  Nenhuma transação encontrada.
                </td>
              </tr>
            ) : (
              data.map((item) => {
                const resolvedCategory =
                  categoriesById.get(item.categoryId) ?? fallbackCategory;

                return (
                  <tr key={item.id} className="border-t border-slate-100 text-xs text-slate-700">
                    <td className="px-4 py-3">{item.description}</td>
                    <td className="px-4 py-3 font-medium">{formatCurrency(item.amount)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="size-2 rounded-full"
                          style={{ backgroundColor: resolvedCategory.color }}
                          aria-hidden
                        />
                        <span>{resolvedCategory.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {item.type === "Saida" ? "Saída" : "Entrada"}
                    </td>
                    <td className="px-4 py-3">
                      <TransactionStatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3">{formatTransactionDateDisplay(item.date)}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                            <button
                              type="button"
                              className="text-blue-600 hover:underline"
                              onClick={() => onEdit(item)}
                            >
                          Editar
                        </button>
                            <button
                              type="button"
                              className="text-red-600 hover:underline"
                              onClick={() => onDelete(item)}
                            >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-center gap-2 border-t border-slate-100 py-4">
        <span className="mr-2 text-[11px] text-slate-500">
          Página {totalItems === 0 ? 0 : page} de {totalPages}
        </span>
        <button
          type="button"
          onClick={onPrevPage}
          disabled={page <= 1}
          className="rounded border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Anterior
        </button>
        <button
          type="button"
          onClick={onNextPage}
          disabled={page >= totalPages || totalPages === 0}
          className="rounded border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Próximo
        </button>
      </div>
    </div>
  );
}