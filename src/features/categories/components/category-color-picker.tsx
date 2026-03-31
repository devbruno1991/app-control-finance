const palette = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#6b7280",
  "#111827",
];

type Props = {
  value: string;
  onChange: (color: string) => void;
};

export default function CategoryColorPicker({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {palette.map((color) => {
        const selected = value === color;

        return (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            className={`size-6 rounded-full border transition ${
              selected ? "ring-2 ring-slate-300 ring-offset-1" : "border-slate-200"
            }`}
            style={{ backgroundColor: color }}
            aria-label={`Selecionar cor ${color}`}
          />
        );
      })}
    </div>
  );
}
