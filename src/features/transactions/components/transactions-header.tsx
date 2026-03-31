import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

type Props = {
  onNewTransaction: () => void;
};

export default function TransactionsHeader({ onNewTransaction }: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-[26px] font-semibold leading-none text-slate-900">
          Transações
        </h1>
        <p className="text-xs text-slate-500">Verifique suas transações completas.</p>
      </div>

      <Button
        type="button"
        size="lg"
        className="h-auto w-full rounded-lg px-4 py-2 shadow-sm sm:w-auto"
        onClick={onNewTransaction}
      >
        <Plus className="size-4" />
        Nova Transação
      </Button>
    </div>
  );
}
