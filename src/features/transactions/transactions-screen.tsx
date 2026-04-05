"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  endOfDay,
  endOfMonth,
  isValid,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfMonth,
} from "date-fns";

import {
  type PeriodSelection,
  PeriodHeader,
} from "@/features/dashboard/components/period-header";
import TransactionModal from "@/features/transactions/components/transaction-modal";
import TransactionsHeader from "@/features/transactions/components/transactions-header";
import TransactionsFilters from "@/features/transactions/components/transactions-filters";
import TransactionsSearch from "@/features/transactions/components/transactions-search";
import TransactionsTable from "@/features/transactions/components/transactions-table";
import { type TransactionItem } from "@/features/transactions/transactions-data";
import { useFinanceStore } from "@/store/use-finance-store";

const fallbackCategoryName = "Sem categoria";
const pageSize = 8;

export default function TransactionsScreen() {
  const today = new Date();
  const items = useFinanceStore((state) => state.transactions);
  const categories = useFinanceStore((state) => state.categories);
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const updateTransaction = useFinanceStore((state) => state.updateTransaction);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [editingItem, setEditingItem] = useState<TransactionItem | null>(null);
  const [periodSelection, setPeriodSelection] = useState<PeriodSelection>({
    currentMonth: today,
    range: {
      from: startOfDay(today),
      to: endOfDay(today),
    },
    viewMode: "today",
  });

  const categoriesById = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories]
  );

  const filteredData = useMemo(() => {
    return items.filter((item: TransactionItem) => {
      const matchFilter =
        activeFilter === "Todas" ? true : item.status === activeFilter;

      const term = search.toLowerCase();
      const categoryName = categoriesById.get(item.categoryId)?.name ?? fallbackCategoryName;
      const matchSearch =
        item.description.toLowerCase().includes(term) ||
        categoryName.toLowerCase().includes(term);
      const parsedDate = parseISO(item.date);
      const matchPeriod = isWithinInterval(parsedDate, {
        start: startOfDay(periodSelection.range.from),
        end: endOfDay(periodSelection.range.to),
      });

      return matchFilter && matchSearch && matchPeriod;
    });
  }, [activeFilter, categoriesById, items, periodSelection.range.from, periodSelection.range.to, search]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(filteredData.length / pageSize)),
    [filteredData.length]
  );

  const pagedData = useMemo(() => {
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const end = start + pageSize;
    return filteredData.slice(start, end);
  }, [filteredData, page, totalPages]);

  const handleCreate = useCallback(
    (payload: Omit<TransactionItem, "id">) => {
      addTransaction(payload);

      // Evita "sumiço" por filtros ativos após criar nova transação.
      setSearch("");
      setActiveFilter("Todas");

      const createdDate = parseISO(payload.date);
      const inCurrentPeriod =
        isValid(createdDate) &&
        isWithinInterval(createdDate, {
          start: startOfDay(periodSelection.range.from),
          end: endOfDay(periodSelection.range.to),
        });

      if (isValid(createdDate) && !inCurrentPeriod) {
        const monthStart = startOfMonth(createdDate);
        const monthEnd = endOfMonth(createdDate);

        setPeriodSelection({
          currentMonth: monthStart,
          range: {
            from: startOfDay(monthStart),
            to: endOfDay(monthEnd),
          },
          viewMode: "month",
        });
      }

      setPage(1);
    },
    [addTransaction, periodSelection.range.from, periodSelection.range.to]
  );

  const handleUpdate = useCallback((payload: Omit<TransactionItem, "id">) => {
    if (!editingItem) return;

    updateTransaction(editingItem.id, payload);
    setEditingItem(null);
    setPage(1);
  }, [editingItem, updateTransaction]);

  const handleDelete = useCallback((item: TransactionItem) => {
    const confirmed = window.confirm(
      `Deseja realmente excluir a transação \"${item.description}\"?`
    );
    if (!confirmed) return;

    deleteTransaction(item.id);
    setPage(1);
  }, [deleteTransaction]);

  const openCreateModal = useCallback(() => {
    setEditingItem(null);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((item: TransactionItem) => {
    setEditingItem(item);
    setModalOpen(true);
  }, []);

  const handlePrevPage = useCallback(() => {
    setPage((prev) => Math.max(1, prev - 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setPage((prev) => Math.min(totalPages, prev + 1));
  }, [totalPages]);

  useEffect(() => {
    setPage(1);
  }, [activeFilter, search, periodSelection.range.from, periodSelection.range.to]);

  return (
    <div className="space-y-4 md:space-y-5">
      <PeriodHeader value={periodSelection} onChange={setPeriodSelection} />

      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="space-y-4">
          <TransactionsHeader onNewTransaction={openCreateModal} />

          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <TransactionsFilters active={activeFilter} onChange={setActiveFilter} />
            <div className="w-full xl:max-w-[760px]">
              <TransactionsSearch value={search} onChange={setSearch} />
            </div>
          </div>

          <TransactionsTable
            data={pagedData}
            categoriesById={categoriesById}
            page={Math.min(page, totalPages)}
            totalPages={totalPages}
            totalItems={filteredData.length}
            onPrevPage={handlePrevPage}
            onNextPage={handleNextPage}
            onEdit={openEditModal}
            onDelete={handleDelete}
          />
        </div>
      </section>

      <TransactionModal
        open={modalOpen}
        onOpenChange={(next) => {
          setModalOpen(next);
          if (!next) {
            setEditingItem(null);
          }
        }}
        categories={categories}
        initialItem={editingItem}
        onSubmit={(payload) => {
          if (editingItem) {
            handleUpdate(payload);
            return;
          }
          handleCreate(payload);
        }}
      />
    </div>
  );
}
