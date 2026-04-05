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
import {
  AGENDA_EVENT_STATUSES,
  AGENDA_EVENT_TYPES,
  type AgendaEvent,
  type AgendaEventStatus,
  type AgendaEventType,
  useFinanceStore,
} from "@/store/use-finance-store";

type AddAgendaEventDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultDate: string;
  mode?: "create" | "edit";
  initialEvent?: AgendaEvent | null;
};

export function AddAgendaEventDialog({
  open,
  onOpenChange,
  defaultDate,
  mode = "create",
  initialEvent = null,
}: AddAgendaEventDialogProps) {
  const addAgendaEvent = useFinanceStore((state) => state.addAgendaEvent);
  const updateAgendaEvent = useFinanceStore((state) => state.updateAgendaEvent);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const date = String(formData.get("date") ?? "").trim();
    const type = String(formData.get("type") ?? "evento") as AgendaEventType;
    const status = String(formData.get("status") ?? "ativo") as AgendaEventStatus;

    if (!title || !date) {
      return;
    }

    const payload = {
      title,
      description,
      date,
      type,
      status,
    };

    if (mode === "edit" && initialEvent) {
      updateAgendaEvent(initialEvent.id, payload);
    } else {
      addAgendaEvent(payload);
    }

    form.reset();
    onOpenChange(false);
  };

  const dialogTitle = mode === "edit" ? "Editar Evento" : "Adicionar Evento";
  const submitLabel = mode === "edit" ? "Salvar Alterações" : "Salvar Evento";
  const resolvedDate = initialEvent?.date ?? defaultDate;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
        <DialogHeader className="space-y-1 border-b border-border/60 px-4 py-4 pr-14 text-left">
          <DialogTitle className="text-base font-semibold text-slate-900">{dialogTitle}</DialogTitle>
          <DialogDescription className="sr-only">
            Formulario para {mode === "edit" ? "editar" : "cadastrar"} um evento da agenda.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 px-4 py-4">
          <div className="space-y-1.5">
            <label htmlFor="agenda-title" className="text-sm font-medium text-slate-700">
              Titulo
            </label>
            <Input
              id="agenda-title"
              name="title"
              type="text"
              placeholder="Ex.: Reuniao com assessor"
              autoComplete="off"
              className="h-10 rounded-lg"
              defaultValue={initialEvent?.title ?? ""}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="agenda-description" className="text-sm font-medium text-slate-700">
              Descricao
            </label>
            <textarea
              id="agenda-description"
              name="description"
              rows={3}
              placeholder="Detalhes do evento ou lembrete"
              defaultValue={initialEvent?.description ?? ""}
              className={cn(
                "w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none transition-colors",
                "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                "dark:bg-input/30"
              )}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="agenda-date" className="text-sm font-medium text-slate-700">
              Data
            </label>
            <Input
              id="agenda-date"
              name="date"
              type="date"
              className="h-10 rounded-lg"
              defaultValue={resolvedDate}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="agenda-type" className="text-sm font-medium text-slate-700">
                Tipo
              </label>
              <select
                id="agenda-type"
                name="type"
                defaultValue={initialEvent?.type ?? "evento"}
                className={cn(
                  "h-10 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm text-foreground outline-none transition-colors",
                  "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                  "dark:bg-input/30"
                )}
              >
                {AGENDA_EVENT_TYPES.map((typeValue) => (
                  <option key={typeValue} value={typeValue}>
                    {typeValue === "evento"
                      ? "Evento"
                      : typeValue === "lembrete"
                        ? "Lembrete"
                        : "Financeiro"}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="agenda-status" className="text-sm font-medium text-slate-700">
                Status
              </label>
              <select
                id="agenda-status"
                name="status"
                defaultValue={initialEvent?.status ?? "ativo"}
                className={cn(
                  "h-10 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm text-foreground outline-none transition-colors",
                  "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                  "dark:bg-input/30"
                )}
              >
                {AGENDA_EVENT_STATUSES.map((statusValue) => (
                  <option key={statusValue} value={statusValue}>
                    {statusValue === "ativo" ? "Ativo" : "Concluido"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button
            type="submit"
            variant="default"
            size="lg"
            className="h-auto w-full rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm"
          >
            {submitLabel}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
