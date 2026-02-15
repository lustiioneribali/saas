import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { ShopTabs } from "@/components/shop/ShopTabs";
import { StoreProfile } from "@/components/shop/StoreProfile";
import { ProductFilters } from "@/components/shop/ProductFilters";
import { ProductCard } from "@/components/shop/ProductCard";
import { products } from "@/data/storeData";

const ProductsPage = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [filter, setFilter] = useState("recommended");

  const sortedProducts = [...products].sort((a, b) => {
    if (filter === "bestsellers") return b.sold - a.sold;
    if (filter === "new") return 0;
    return 0;
  });

  return (
    <div className="min-h-screen bg-secondary pb-20">
      <ShopHeader />
      <StoreProfile />
      <ShopTabs />
      <ProductFilters
        currentView={viewMode}
        currentFilter={filter}
        onViewChange={setViewMode}
        onFilterChange={setFilter}
      />

      {/* Discount Banner */}
      <div className="bg-background px-4 py-3 flex items-center justify-between border-b border-border">
        <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">
          Desconto de
        </span>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>

      {/* Products */}
      <main>
        {viewMode === "list" ? (
          <div>
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="list" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 p-4">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="grid" />
            ))}
          </div>
        )}

        <div className="text-center py-8 text-muted-foreground text-sm">
          Não há mais produtos
        </div>
      </main>
    </div>
  );
};

export default ProductsPage;
