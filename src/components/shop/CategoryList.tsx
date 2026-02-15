import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categories } from "@/data/storeData";

export const CategoryList = () => {
  return (
    <div className="bg-background">
      {categories.map((category) => (
        <Link
          key={category.id}
          to={`/categoria/${category.slug}`}
          className="flex items-center gap-4 px-4 py-3 border-b border-border"
        >
          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="flex-1 text-sm text-foreground">{category.name}</span>
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-sm">{category.productCount}</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </Link>
      ))}
    </div>
  );
};
