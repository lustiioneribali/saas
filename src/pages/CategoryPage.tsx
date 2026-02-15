import { useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { ShopTabs } from "@/components/shop/ShopTabs";
import { FlashSale } from "@/components/shop/FlashSale";
import { TopProducts } from "@/components/shop/TopProducts";
import { NewReleases } from "@/components/shop/NewReleases";
import { RecommendedSection } from "@/components/shop/RecommendedSection";
import { ProductFilters } from "@/components/shop/ProductFilters";
import { ProductCard } from "@/components/shop/ProductCard";
import { getCategoryBySlug, getProductsByCategory, products } from "@/data/storeData";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug || "");
  const categoryProducts = getProductsByCategory(slug || "");
  
  const [activeTab, setActiveTab] = useState<"home" | "products">("home");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [filter, setFilter] = useState("recommended");
  const [showAll, setShowAll] = useState(false);

  const tabs = [
    { label: "Página inicial", path: `/categoria/${slug}` },
    { label: "Produtos", path: `/categoria/${slug}/produtos` },
    { label: "Categorias", path: "/categorias" },
  ];

  // Use all products if category has few items
  const displayProducts = categoryProducts.length > 0 ? categoryProducts : products;

  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Categoria não encontrada</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary pb-20">
      <ShopHeader />
      <ShopTabs tabs={tabs} />

      {activeTab === "home" ? (
        <main className="divide-y-8 divide-secondary">
          {/* Category Banner */}
          <div className="bg-background p-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-lg overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">{category.name}</h1>
                <p className="text-sm text-muted-foreground">
                  {category.productCount} produtos
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAll(!showAll)}
              className="w-full mt-3 py-2 text-sm text-muted-foreground flex items-center justify-center gap-1"
            >
              Ver mais
              <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
            </button>
          </div>

          <FlashSale />
          <TopProducts />
          <NewReleases />
          <RecommendedSection />
        </main>
      ) : (
        <main>
          <ProductFilters
            currentView={viewMode}
            currentFilter={filter}
            onViewChange={setViewMode}
            onFilterChange={setFilter}
          />
          {viewMode === "list" ? (
            <div>
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} variant="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 p-4">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} variant="grid" />
              ))}
            </div>
          )}
        </main>
      )}
    </div>
  );
};

export default CategoryPage;
