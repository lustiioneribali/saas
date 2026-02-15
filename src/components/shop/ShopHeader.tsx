import { ChevronLeft, Search, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";

interface ShopHeaderProps {
  searchText?: string;
  showSearch?: boolean;
  showBack?: boolean;
}

export const ShopHeader = ({
  searchText = "Pesquisar",
  showSearch = true,
  showBack = true,
}: ShopHeaderProps) => {
  const navigate = useNavigate();
  const { totalItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="flex items-center gap-2 px-3 py-2">
        {showBack && (
          <button onClick={() => navigate(-1)} className="p-1 -ml-1">
            <ChevronLeft className="w-6 h-6 text-foreground" strokeWidth={2} />
          </button>
        )}

        {showSearch && (
          <div className="flex-1 flex items-center gap-2 bg-[#f1f1f2] rounded-full px-3 py-2">
            <Search className="w-4 h-4 text-[#86868b]" strokeWidth={2} />
            <span className="text-[#86868b] text-[15px]">{searchText}</span>
          </div>
        )}

        <div className="flex items-center gap-1">
          <button onClick={openCart} className="relative p-2">
            <ShoppingCart className="w-[22px] h-[22px] text-foreground" strokeWidth={2} />
            {totalItems > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
