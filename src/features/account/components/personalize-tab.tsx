import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const selectClass =
  "h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60";

export default function PersonalizeTab() {
  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-lg font-semibold text-slate-800">Personalizar Assistente - (Beta)</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Ajuste o estilo de respostas dos registros e relatórios do seu assessor no WhatsApp.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground sm:text-sm">Humor da IA</label>
          <select className={cn(selectClass)} defaultValue="humorada">
            <option value="humorada">Humorada</option>
            <option value="neutra">Neutra</option>
            <option value="formal">Formal</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground sm:text-sm">
            Tamanho das Respostas
          </label>
          <select className={cn(selectClass)} defaultValue="longa">
            <option value="curta">Curta</option>
            <option value="media">Média</option>
            <option value="longa">Longa</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground sm:text-sm">
            Horário do Lembrete Diário (Em Breve)
          </label>
          <select className={cn(selectClass)} defaultValue="08:00" disabled>
            <option value="08:00">08:00</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground sm:text-sm">
            Tempo Padrão de Lembrete (Em Breve)
          </label>
          <select className={cn(selectClass)} defaultValue="30" disabled>
            <option value="30">30 minutos</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex justify-start">
        <Button type="button" variant="default">
          Salvar Personalizações
        </Button>
      </div>
    </section>
  );
}
