import { Pencil, Trash2 } from "lucide-react";

import type { Category } from "../categories-data";

type Props = {
  category: Category;
  onEdit: (category: Category) => void;
  onDelete: (id: string) => void;
};

export default function CategoryItem({ category, onEdit, onDelete }: Props) {
  return (
    <article className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <span
          className="size-2.5 rounded-full"
          style={{ backgroundColor: category.color }}
          aria-hidden
        />
        <span className="text-sm text-slate-800">{category.name}</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onEdit(category)}
          className="rounded p-1 text-blue-600 transition hover:bg-blue-50"
          aria-label={`Editar categoria ${category.name}`}
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(category.id)}
          className="rounded p-1 text-red-600 transition hover:bg-red-50"
          aria-label={`Excluir categoria ${category.name}`}
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </article>
  );
}
