type Props = {
  active: string;
  onChange: (value: string) => void;
};

const options = ["Todas", "Pago", "Recebido", "A pagar", "A receber"];

export default function TransactionsFilters({ active, onChange }: Props) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-md border border-slate-200 bg-slate-50 p-1">
      {options.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onChange(item)}
          className={`rounded-sm px-3 py-1.5 text-[11px] font-medium transition ${
            active === item
              ? "bg-white text-slate-800 shadow-[0_0_0_1px_rgba(226,232,240,1)]"
              : "text-slate-600 hover:bg-white/70"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}