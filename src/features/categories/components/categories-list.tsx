import type { Category } from "../categories-data";
import CategoryItem from "./category-item";

type Props = {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (id: string) => void;
};

export default function CategoriesList({ categories, onEdit, onDelete }: Props) {
  return (
    <section className="space-y-2">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Minhas Categorias ({categories.length})
      </h2>

      <div className="space-y-2">
        {categories.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500">
            Nenhuma categoria encontrada.
          </div>
        ) : (
          categories.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
}
