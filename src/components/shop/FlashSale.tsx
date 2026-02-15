import { useState, useEffect } from "react";
import { Zap, ChevronDown } from "lucide-react";
import { getFlashSaleProducts } from "@/data/storeData";
import { ProductCard } from "./ProductCard";

export const FlashSale = () => {
  const products = getFlashSaleProducts();
  const [timeLeft, setTimeLeft] = useState({
    hours: 61,
    minutes: 58,
    seconds: 55,
  });
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 0;
          minutes = 0;
          seconds = 0;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const displayProducts = showAll ? products : products.slice(0, 3);

  return (
    <section className="bg-background">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-1">
          <span className="text-[17px] font-bold text-foreground">F</span>
          <Zap className="w-4 h-4 text-[#ffc107] fill-[#ffc107]" />
          <span className="text-[17px] font-bold text-foreground">ash Sale</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[13px] text-[#86868b]">Termina em</span>
          <div className="flex items-center gap-0.5 ml-1">
            <span className="bg-[#161823] text-white text-[11px] font-mono font-medium px-1.5 py-0.5 rounded min-w-[24px] text-center">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
            <span className="text-[#161823] font-medium">:</span>
            <span className="bg-[#161823] text-white text-[11px] font-mono font-medium px-1.5 py-0.5 rounded min-w-[24px] text-center">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="text-[#161823] font-medium">:</span>
            <span className="bg-[#161823] text-white text-[11px] font-mono font-medium px-1.5 py-0.5 rounded min-w-[24px] text-center">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="divide-y divide-[#f1f1f2]">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} variant="flashsale" />
        ))}
      </div>

      {/* Show More */}
      {products.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full py-3 text-[13px] text-[#86868b] flex items-center justify-center gap-1 border-t border-[#f1f1f2]"
        >
          {showAll ? "Ver menos" : "Ver mais"}
          <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
        </button>
      )}
    </section>
  );
};
