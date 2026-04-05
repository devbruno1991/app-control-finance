import { cn } from "@/lib/utils";

export type AccountTabId = "perfil" | "personalizar" | "plano" | "integracoes";

type TabDef = { id: AccountTabId; label: string };

type AccountTabsProps = {
  tabs: TabDef[];
  active: AccountTabId;
  onChange: (id: AccountTabId) => void;
};

export default function AccountTabs({ tabs, active, onChange }: AccountTabsProps) {
  return (
    <div className="border-b border-border/60">
      <div className="-mb-px flex flex-wrap gap-x-1 gap-y-0 sm:gap-x-8">
        {tabs.map((t) => {
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              className={cn(
                "relative border-b-2 py-3 text-sm font-medium transition-colors",
                isActive
                  ? "border-slate-900 text-slate-900"
                  : "border-transparent text-muted-foreground hover:text-slate-800"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
