import { getRecommendedProducts } from "@/data/storeData";
import { ProductCard } from "./ProductCard";

export const RecommendedSection = () => {
  const products = getRecommendedProducts();
  
  return (
    <section className="bg-background py-4">
      <div className="flex items-center justify-center gap-4 px-4 mb-4">
        <div className="h-px bg-primary flex-1" />
        <h2 className="text-sm font-medium text-foreground whitespace-nowrap">
          Recomendado para você
        </h2>
        <div className="h-px bg-primary flex-1" />
      </div>

      <div className="grid grid-cols-2 gap-2 px-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} variant="grid" />
        ))}
      </div>
    </section>
  );
};
