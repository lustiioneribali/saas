import { Link } from "react-router-dom";
import { Star, ShoppingCart, Zap } from "lucide-react";
import { Product } from "@/data/storeData";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  variant?: "grid" | "list" | "horizontal" | "flashsale";
  showRanking?: number;
}

export const ProductCard = ({ product, variant = "list", showRanking }: ProductCardProps) => {
  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  };

  // Flash Sale horizontal card
  if (variant === "flashsale") {
    return (
      <Link to={`/produto/${product.slug}`} className="flex gap-3 px-4 py-3 bg-background">
        <div className="w-[100px] h-[100px] rounded-lg overflow-hidden flex-shrink-0 bg-[#f8f8f8]">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/200x200?text=Produto"; }} />
        </div>
        <div className="flex-1 flex flex-col min-w-0">
          <p className="text-[15px] text-foreground leading-[1.3] line-clamp-2 mb-1">{product.name}</p>
          <div className="flex items-center gap-1.5 mb-2 flex-wrap">
            <span className="bg-primary text-white text-[11px] font-medium px-1.5 py-0.5 rounded">{product.discount}</span>
            {product.freeShipping && <span className="text-[#00a67e] text-[11px] font-medium">Frete grátis</span>}
          </div>
          {product.flashSaleProgress && (
            <div className="h-[18px] rounded-full overflow-hidden bg-[#ffe8d9] mb-2">
              <div className="h-full rounded-full flex items-center justify-end pr-2 text-[11px] text-white font-medium"
                style={{ width: `${Math.max(product.flashSaleProgress, 30)}%`, background: 'linear-gradient(90deg, #ff8533 0%, #fe2c55 100%)' }}>
                {product.flashSaleProgress}% vendido(s)<Zap className="w-3 h-3 ml-0.5 fill-white" />
              </div>
            </div>
          )}
          <div className="flex items-end justify-between mt-auto">
            <div>
              <div className="flex items-baseline gap-0.5">
                <span className="text-[10px] text-primary font-semibold">R$</span>
                <span className="text-[20px] text-primary font-bold leading-none">{formatPrice(product.price).split(',')[0]}</span>
                <span className="text-[12px] text-primary font-semibold">,{formatPrice(product.price).split(',')[1]}</span>
              </div>
              <span className="text-[12px] text-[#86868b] line-through">R$ {formatPrice(product.originalPrice)}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid card
  if (variant === "grid") {
    return (
      <Link to={`/produto/${product.slug}`} className="block bg-background rounded-lg overflow-hidden">
        <div className="relative aspect-square bg-[#f8f8f8]">
          {showRanking && (
            <div className={cn("absolute top-1.5 left-1.5 w-5 h-5 rounded flex items-center justify-center text-white text-[11px] font-bold",
              showRanking === 1 ? "bg-primary" : showRanking === 2 ? "bg-[#ff8533]" : "bg-[#86868b]")}>{showRanking}</div>
          )}
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/200x200?text=Produto"; }} />
        </div>
        <div className="p-2">
          <p className="text-[13px] text-foreground line-clamp-2 leading-[1.3] mb-1">{product.name}</p>
          <div className="flex items-center gap-1 mb-1 flex-wrap">
            <span className="bg-primary text-white text-[10px] font-medium px-1 py-0.5 rounded">{product.discount}</span>
            {product.isFlashSale && (
              <span className="text-[#ff8533] text-[10px] font-medium flex items-center"><Zap className="w-2.5 h-2.5" /> Flash</span>
            )}
          </div>
          <div className="flex items-baseline gap-0.5">
            <span className="text-[10px] text-primary font-semibold">R$</span>
            <span className="text-[16px] text-primary font-bold leading-none">{formatPrice(product.price).split(',')[0]}</span>
            <span className="text-[11px] text-primary font-semibold">,{formatPrice(product.price).split(',')[1]}</span>
          </div>
          <span className="text-[11px] text-[#86868b] line-through block">R$ {formatPrice(product.originalPrice)}</span>
          <p className="text-[11px] text-[#86868b] mt-0.5">{product.sold} vendido(s)</p>
        </div>
      </Link>
    );
  }

  // Horizontal card
  if (variant === "horizontal") {
    return (
      <Link to={`/produto/${product.slug}`} className="flex gap-3 p-4 bg-background">
        <div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0 bg-[#f8f8f8]">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/200x200?text=Produto"; }} />
        </div>
        <div className="flex-1 flex flex-col min-w-0">
          <p className="text-[14px] text-foreground line-clamp-2 leading-[1.3] mb-1">{product.name}</p>
          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
            <span className="bg-primary text-white text-[10px] font-medium px-1.5 py-0.5 rounded">{product.discount}</span>
            {product.freeShipping && <span className="text-[#00a67e] text-[10px] font-medium">Frete grátis</span>}
          </div>
          {product.isFlashSale && product.flashSaleProgress && (
            <div className="h-4 rounded-full overflow-hidden bg-[#ffe8d9] mb-2">
              <div className="h-full rounded-full flex items-center justify-end pr-1.5 text-[10px] text-white font-medium"
                style={{ width: `${Math.max(product.flashSaleProgress, 30)}%`, background: 'linear-gradient(90deg, #ff8533 0%, #fe2c55 100%)' }}>
                {product.flashSaleProgress}% vendido(s) <Zap className="w-2.5 h-2.5 ml-0.5 fill-white" />
              </div>
            </div>
          )}
          <div className="mt-auto flex items-end justify-between">
            <div>
              <div className="flex items-baseline gap-0.5">
                <span className="text-[10px] text-primary font-semibold">R$</span>
                <span className="text-[18px] text-primary font-bold leading-none">{formatPrice(product.price).split(',')[0]}</span>
                <span className="text-[11px] text-primary font-semibold">,{formatPrice(product.price).split(',')[1]}</span>
              </div>
              <span className="text-[11px] text-[#86868b] line-through">R$ {formatPrice(product.originalPrice)}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default list variant
  return (
    <Link to={`/produto/${product.slug}`} className="flex gap-3 p-4 bg-background border-b border-border">
      <div className="w-36 h-36 rounded-lg overflow-hidden flex-shrink-0 bg-[#f8f8f8]">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/200x200?text=Produto"; }} />
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        <p className="text-[14px] text-foreground line-clamp-2 leading-[1.3] mb-2">{product.name}</p>
        <div className="flex items-center gap-1.5 flex-wrap mb-2">
          <span className="bg-primary text-white text-[10px] font-medium px-1.5 py-0.5 rounded">{product.discount}</span>
          {product.freeShipping && <span className="text-[#00a67e] text-[10px] font-medium">Frete grátis</span>}
          {product.installments && <span className="text-[#00a67e] text-[10px]">{product.installments}</span>}
        </div>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3 h-3 fill-[#ffc107] text-[#ffc107]" />
          <span className="text-[12px] text-foreground font-medium">{product.rating}</span>
          <span className="text-[12px] text-[#86868b]">| {product.sold} vendido(s)</span>
        </div>
        <div className="mt-auto flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-0.5">
              <span className="text-[10px] text-primary font-semibold">R$</span>
              <span className="text-[20px] text-primary font-bold leading-none">{formatPrice(product.price).split(',')[0]}</span>
              <span className="text-[12px] text-primary font-semibold">,{formatPrice(product.price).split(',')[1]}</span>
            </div>
            <span className="text-[12px] text-[#86868b] line-through">R$ {formatPrice(product.originalPrice)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
