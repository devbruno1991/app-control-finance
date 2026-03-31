type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function TransactionsSearch({ value, onChange }: Props) {
  return (
    <input
      type="text"
      placeholder="Pesquisar por descrição, categoria..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300"
    />
  );
}