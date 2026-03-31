"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Category } from "../categories-data";
import CategoryColorPicker from "./category-color-picker";

type CategoryInput = {
  name: string;
  color: string;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCategory: Category | null;
  onSave: (payload: CategoryInput) => void;
};

const defaultColor = "#3b82f6";

export default function CategoryDialog({
  open,
  onOpenChange,
  initialCategory,
  onSave,
}: Props) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(defaultColor);

  useEffect(() => {
    if (!open) return;

    setName(initialCategory?.name ?? "");
    setColor(initialCategory?.color ?? defaultColor);
  }, [initialCategory, open]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave({ name, color });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {initialCategory ? "Editar categoria" : "Criar nova categoria"}
            </DialogTitle>
            <DialogDescription>
              Informe o nome e selecione uma cor para identificar a categoria.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1.5">
            <label htmlFor="category-name" className="text-sm font-medium text-slate-700">
              Nome da categoria
            </label>
            <input
              id="category-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex.: Alimentação"
              className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300"
              required
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-medium text-slate-700">Cor</span>
            <CategoryColorPicker value={color} onChange={setColor} />
          </div>

          <DialogFooter className="bg-transparent p-0 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Salvar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
