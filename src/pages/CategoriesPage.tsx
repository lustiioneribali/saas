import { ShopHeader } from "@/components/shop/ShopHeader";
import { ShopTabs } from "@/components/shop/ShopTabs";
import { CategoryList } from "@/components/shop/CategoryList";

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <ShopHeader />
      <ShopTabs />
      <CategoryList />
    </div>
  );
};

export default CategoriesPage;
