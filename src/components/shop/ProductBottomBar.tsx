import { Store, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/data/storeData";

interface ProductBottomBarProps {
  product: Product;
  onAddToCart: () => void;
}

export const ProductBottomBar = ({ product, onAddToCart }: ProductBottomBarProps) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-[#f1f1f2] px-3 py-2 flex items-center gap-2 z-50 safe-area-inset-bottom">
      {/* Store Icon */}
      <Link to="/" className="flex flex-col items-center justify-center px-2 py-1">
        <Store className="w-5 h-5 text-[#86868b]" strokeWidth={1.5} />
        <span className="text-[10px] text-[#86868b] mt-0.5">Loja</span>
      </Link>

      {/* Add to Cart Button */}
      <button
        onClick={onAddToCart}
        className="flex-1 bg-[#161823] text-white py-3 rounded-full font-medium flex items-center justify-center gap-2 text-[14px]"
      >
        <ShoppingCart className="w-4 h-4" />
        Adicionar ao carrinho
      </button>
    </div>
  );
};
