type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function CategoriesSearch({ value, onChange }: Props) {
  return (
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Pesquisar categorias..."
      className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300"
    />
  );
}
