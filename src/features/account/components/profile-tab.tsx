import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ProfileTab() {
  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Minhas Informações</h2>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            <Button type="button" variant="secondary" size="sm">
              Salvar
            </Button>
            <Button type="button" variant="outline" size="sm">
              Alterar senha
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground sm:text-sm">Nome</label>
            <Input readOnly disabled value="Bruno Eduardo Diniz Abreu" className="bg-muted/40" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground sm:text-sm">E-mail</label>
            <Input readOnly disabled value="brunoabreu2013@gmail.com" className="bg-muted/40" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground sm:text-sm">Telefone</label>
            <Input readOnly disabled value="559891563974" className="bg-muted/40" />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
        <h2 className="text-lg font-semibold text-slate-800">Convidar Novo Usuário</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Gere um código e envie para a pessoa que deseja se conectar à sua conta. Ela poderá enviar
          esse código no WhatsApp para iniciar o cadastro automaticamente.
        </p>
        <div className="mt-6 flex justify-center">
          <Button type="button" variant="default">
            Gerar Código de Convite
          </Button>
        </div>
      </section>
    </div>
  );
}
