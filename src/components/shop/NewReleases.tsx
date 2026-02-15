import { Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { getNewReleases } from "@/data/storeData";

export const NewReleases = () => {
  const products = getNewReleases();

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  };

  return (
    <section className="bg-background py-4">
      <h2 className="text-lg font-bold text-foreground px-4 mb-3">Novos lançamentos</h2>

      <div className="divide-y divide-border">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/produto/${product.slug}`}
            className="flex gap-3 p-4"
          >
            <div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground line-clamp-2 mb-2">{product.name}</p>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                {product.isFlashSale && (
                  <span className="inline-flex items-center bg-tiktok-orange/10 text-tiktok-orange px-2 py-0.5 rounded text-[10px] font-medium">
                    <Zap className="w-3 h-3 mr-0.5" /> Oferta Relâmpago
                  </span>
                )}
                <span className="tiktok-badge tiktok-badge-discount text-[10px]">
                  {product.discount}
                </span>
              </div>
              <div className="flex items-end justify-between mt-auto">
                <div>
                  <p className="tiktok-price text-lg">R$ {formatPrice(product.price)}</p>
                  <div className="flex items-center gap-2">
                    <p className="tiktok-price-original">R$ {formatPrice(product.originalPrice)}</p>
                    <span className="text-primary text-xs">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
