import { ShopHeader } from "@/components/shop/ShopHeader";
import { ShopTabs } from "@/components/shop/ShopTabs";
import { StoreProfile } from "@/components/shop/StoreProfile";
import { FlashSale } from "@/components/shop/FlashSale";
import { TopProducts } from "@/components/shop/TopProducts";
import { NewReleases } from "@/components/shop/NewReleases";
import { RecommendedSection } from "@/components/shop/RecommendedSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-secondary pb-20">
      <ShopHeader />
      <StoreProfile />
      <ShopTabs />
      
      <main className="divide-y-8 divide-secondary">
        <FlashSale />
        <TopProducts />
        <NewReleases />
        <RecommendedSection />
      </main>
    </div>
  );
};

export default Index;
