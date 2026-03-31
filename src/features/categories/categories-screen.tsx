"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { initialCategories, type Category } from "@/features/categories/categories-data";
import CategoriesHeader from "@/features/categories/components/categories-header";
import CategoriesList from "@/features/categories/components/categories-list";
import CategoriesSearch from "@/features/categories/components/categories-search";
import CategoryDialog from "@/features/categories/components/category-dialog";

type CategoryInput = {
  name: string;
  color: string;
};

export default function CategoriesScreen() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return categories;
    }

    return categories.filter((category) => category.name.toLowerCase().includes(term));
  }, [categories, search]);

  const handleCreateCategory = () => {
    setEditingCategory(null);
    setDialogOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setDialogOpen(true);
  };

  const handleDeleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((category) => category.id !== id));
  };

  const handleSaveCategory = ({ name, color }: CategoryInput) => {
    const normalizedName = name.trim();

    if (!normalizedName) {
      return;
    }

    setCategories((prev) => {
      if (editingCategory) {
        return prev.map((category) =>
          category.id === editingCategory.id
            ? { ...category, name: normalizedName, color }
            : category
        );
      }

      return [
        ...prev,
        {
          id: crypto.randomUUID(),
          name: normalizedName,
          color,
        },
      ];
    });

    setDialogOpen(false);
    setEditingCategory(null);
  };

  return (
    <section className="space-y-4">
      <CategoriesHeader />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="outline"
          className="h-9 justify-start text-xs sm:min-w-[182px]"
          onClick={handleCreateCategory}
        >
          <Plus className="size-3.5" />
          Criar Nova Categoria
        </Button>

        <div className="w-full sm:max-w-[320px]">
          <CategoriesSearch value={search} onChange={setSearch} />
        </div>
      </div>

      <CategoriesList
        categories={filteredCategories}
        onEdit={handleEditCategory}
        onDelete={handleDeleteCategory}
      />

      <CategoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initialCategory={editingCategory}
        onSave={handleSaveCategory}
      />
    </section>
  );
}
