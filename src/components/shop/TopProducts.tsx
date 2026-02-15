import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getTopProducts } from "@/data/storeData";
import { ProductCard } from "./ProductCard";

export const TopProducts = () => {
  const products = getTopProducts();

  return (
    <section className="bg-background py-3">
      {/* Header */}
      <div className="flex items-center justify-between px-4 mb-2">
        <h2 className="text-[16px] font-bold text-foreground">Principais produtos</h2>
        <Link to="/produtos" className="flex items-center text-[13px] text-[#86868b]">
          Ver mais <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Products Grid - Horizontal Scroll */}
      <div className="flex gap-2 px-4 overflow-x-auto pb-2 scrollbar-hide">
        {products.map((product, index) => (
          <div key={product.id} className="w-[130px] flex-shrink-0">
            <ProductCard product={product} variant="grid" showRanking={index + 1} />
          </div>
        ))}
      </div>
    </section>
  );
};
