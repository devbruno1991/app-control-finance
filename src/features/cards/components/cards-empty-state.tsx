import { CreditCard } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function CardsEmptyState() {
  return (
    <Card className="min-h-[232px] gap-0 rounded-xl border border-border/60 bg-white py-0 shadow-sm">
      <CardHeader className="shrink-0 items-center space-y-0 pb-0 pt-5 text-center sm:px-5">
        <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-border/60 bg-muted/40 text-muted-foreground">
          <CreditCard className="size-5" aria-hidden />
        </div>
        <CardTitle className="text-base font-semibold text-slate-900">
          Você ainda não possui cartões cadastrados
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center px-5 pb-6 pt-4" />
    </Card>
  );
}
