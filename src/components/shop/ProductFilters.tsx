import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductFiltersProps {
  onViewChange: (view: "grid" | "list") => void;
  onFilterChange: (filter: string) => void;
  currentView: "grid" | "list";
  currentFilter: string;
}

export const ProductFilters = ({
  onViewChange,
  onFilterChange,
  currentView,
  currentFilter,
}: ProductFiltersProps) => {
  const filters = [
    { id: "recommended", label: "Recomendado" },
    { id: "bestsellers", label: "Mais vendidos" },
    { id: "new", label: "Lançamentos" },
  ];

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background">
      <div className="flex items-center gap-4">
        {filters.map((filter, index) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={cn(
              "text-sm font-medium",
              currentFilter === filter.id ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {filter.label}
            {index < filters.length - 1 && (
              <span className="text-border ml-4">|</span>
            )}
          </button>
        ))}
      </div>

      <button
        onClick={() => onViewChange(currentView === "grid" ? "list" : "grid")}
        className="p-1"
      >
        {currentView === "grid" ? (
          <List className="w-5 h-5 text-muted-foreground" />
        ) : (
          <LayoutGrid className="w-5 h-5 text-muted-foreground" />
        )}
      </button>
    </div>
  );
};
