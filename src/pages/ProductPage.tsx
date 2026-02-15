import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Star, 
  ChevronRight, 
  Shield, 
  Check, 
  Truck, 
  Grid3X3, 
  Play,
  Camera,
  ChevronDown
} from "lucide-react";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { ProductBottomBar } from "@/components/shop/ProductBottomBar";
import { CartModal } from "@/components/shop/CartModal";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductReviews } from "@/components/shop/ProductReviews";
import { ProductDescriptionSection } from "@/components/shop/ProductDescriptionSection";
import { getProductBySlug, products, storeConfig, getRecommendedProducts } from "@/data/storeData";
import { getReviewsByProductSlug } from "@/data/reviews";
import { cn } from "@/lib/utils";

const ProductPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const reviewsData = getReviewsByProductSlug(slug || "");
  
  const [activeTab, setActiveTab] = useState<"overview" | "reviews" | "description" | "recommendations">("overview");
  const [currentImage, setCurrentImage] = useState(0);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [couponRedeemed, setCouponRedeemed] = useState(false);
  const [isFollowingBrand, setIsFollowingBrand] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Produto não encontrado</p>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  };

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const reviewsFormatted = reviewsData.stats.totalReviews >= 1000 
    ? `${(reviewsData.stats.totalReviews / 1000).toFixed(1)} mil` 
    : reviewsData.stats.totalReviews.toString();

  const tabs = [
    { id: "overview", label: "Visão geral" },
    { id: "reviews", label: "Avaliações" },
    { id: "description", label: "Descrição" },
    { id: "recommendations", label: "Recomendações" },
  ];

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-28">
      <ShopHeader searchText={product.name.slice(0, 20) + "..."} />

      {/* Product Tabs */}
      <nav className="flex border-b border-border overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={cn(
              "px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
              activeTab === tab.id 
                ? "text-foreground border-foreground" 
                : "text-muted-foreground border-transparent"
            )}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      {activeTab === "overview" && (
        <div>
          {/* Image Gallery */}
<div className="relative aspect-square bg-background">
  <img
    src={product.images[currentImage]}
    alt={product.name}
    className="w-full h-full object-contain"
  />

  <div className="absolute bottom-4 right-4 bg-foreground/70 text-background text-xs px-2 py-1 rounded">
    {currentImage + 1}/{product.images.length}
  </div>
</div>

          {/* Image Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 p-4 overflow-x-auto scrollbar-hide">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={cn(
                    "w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2",
                    currentImage === idx ? "border-foreground" : "border-transparent"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Price Section */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded font-medium">
                -{discount}%
              </span>
              <span className="tiktok-price text-2xl">R$ {formatPrice(product.price)}</span>
              <span className="text-tiktok-green">✓</span>
              <span className="tiktok-price-original ml-2">R$ {formatPrice(product.originalPrice)}</span>
            </div>
            
            {product.installments && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <Truck className="w-4 h-4" />
                <span>{product.installments}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-primary mb-3">
              <span>🎫</span>
              <span>Desconto de 25%, máximo de R$ 35</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </div>

            <h1 className="text-base font-medium text-foreground mb-2">
              {product.name}
            </h1>

            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-tiktok-yellow text-tiktok-yellow" />
              <span className="text-sm font-medium">{reviewsData.stats.averageRating}</span>
              <button 
                onClick={() => setActiveTab("reviews")}
                className="text-sm text-primary"
              >
                ({reviewsFormatted})
              </button>
              <span className="text-sm text-muted-foreground">| {product.sold} vendidos</span>
            </div>
          </div>

          {/* Shipping */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {product.freeShipping && (
                    <span className="bg-tiktok-green/10 text-tiktok-green text-xs px-2 py-0.5 rounded font-medium">
                      Frete grátis
                    </span>
                  )}
                  <span className="text-sm text-foreground">Receba até {product.shippingDate}</span>
                </div>
                <p className="text-xs text-muted-foreground">Taxa de envio: {product.shippingCost}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          {/* Variants */}
          {product.variants.length > 0 && (
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Grid3X3 className="w-5 h-5 text-muted-foreground" />
                <div className="flex gap-2">
                  {product.variants.slice(0, 3).map((v) => (
                    <div key={v.id} className="w-8 h-8 rounded overflow-hidden">
                      <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-sm text-foreground flex-1">
                  {product.variants.length} opções disponíveis
                </span>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          )}

          {/* Customer Protection */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-tiktok-orange" />
              <span className="text-sm font-medium text-tiktok-orange">Proteção do cliente</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Check className="w-3 h-3 text-tiktok-green" />
                Devolução gratuita
              </div>
              <div className="flex items-center gap-1">
                <Check className="w-3 h-3 text-tiktok-green" />
                Reembolso automático por danos
              </div>
              <div className="flex items-center gap-1">
                <Check className="w-3 h-3 text-tiktok-green" />
                Pagamento seguro
              </div>
              <div className="flex items-center gap-1">
                <Check className="w-3 h-3 text-tiktok-green" />
                Reembolso automático por atraso
              </div>
            </div>
          </div>

          {/* Offers */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-foreground">Ofertas</h3>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide">
              <div className="flex-shrink-0 bg-secondary rounded-lg p-3 min-w-[200px]">
                <p className="font-medium text-foreground text-sm">Cupom de envio</p>
                <p className="text-xs text-muted-foreground">Desconto de R$ 5 no frete em pedidos acima de R$ 109</p>
                <button 
                  onClick={() => setCouponRedeemed(true)}
                  disabled={couponRedeemed}
                  className={cn(
                    "mt-2 px-4 py-1 rounded text-sm flex items-center gap-1 transition-colors",
                    couponRedeemed 
                      ? "bg-secondary text-muted-foreground cursor-default border border-border" 
                      : "border border-primary text-primary"
                  )}
                >
                  {couponRedeemed ? (
                    <>
                      <Check className="w-3 h-3" />
                      Resgatado
                    </>
                  ) : (
                    "Resgatar"
                  )}
                </button>
              </div>
              <div className="flex-shrink-0 bg-secondary rounded-lg p-3 min-w-[150px]">
                <p className="text-primary font-bold">25% OFF</p>
                <p className="text-xs text-muted-foreground">nos pedidos</p>
              </div>
            </div>
          </div>

          {/* Creator Videos */}
          {false && product.creatorVideos.length > 0 && (
            <div className="p-4 border-b border-border">
              <h3 className="font-medium text-foreground mb-3">
                Vídeos de criadores ({product.creatorVideos.length}+)
              </h3>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {product.creatorVideos.map((video) => (
                  <div key={video.id} className="flex-shrink-0 w-28">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-2">
                      <img
                        src={video.thumbnail}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 bg-background/80 rounded-full flex items-center justify-center">
                          <Play className="w-5 h-5 text-foreground fill-foreground" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 left-2 flex items-center gap-1">
                        <img
                          src={video.creatorAvatar}
                          alt=""
                          className="w-5 h-5 rounded-full"
                        />
                        <span className="text-primary-foreground text-xs font-medium drop-shadow">
                          {video.creatorName}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customer Reviews - Preview */}
          <ProductReviews
            productSlug={slug || ""}
            stats={reviewsData.stats}
            reviews={reviewsData.reviews}
            filterTags={reviewsData.filterTags}
            storeName={storeConfig.name}
            storeLogo={storeConfig.logo}
            variant="preview"
            onViewAll={() => setActiveTab("reviews")}
          />

          {/* Brand Info */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <img 
                  src={product.brand.logo} 
                  alt={product.brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{product.brand.name}</p>
                <p className="text-sm text-muted-foreground">{product.brand.totalSales} vendido(s)</p>
              </div>
              <button 
                onClick={() => setIsFollowingBrand(!isFollowingBrand)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm flex items-center gap-1 transition-colors",
                  isFollowingBrand 
                    ? "bg-secondary text-foreground border border-border" 
                    : "border border-border text-foreground"
                )}
              >
                {isFollowingBrand ? (
                  <>
                    <Check className="w-3 h-3" />
                    Seguindo
                  </>
                ) : (
                  "Seguir"
                )}
              </button>
            </div>
          </div>

          {/* More from Store */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-foreground">Mais desta loja</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide">
{relatedProducts.slice(0, 4).map((p) => (
  <Link
    key={p.id}
    to={`/produto/${p.slug}`}
    className="flex-shrink-0 w-28"
  >
    <div className="aspect-square rounded-lg overflow-hidden mb-1">
      <img
        src={p.images[0]}
        alt={p.name}
        className="w-full h-full object-cover"
      />
    </div>

    {p.freeShipping && (
      <span className="text-tiktok-green text-[10px]">Frete grátis</span>
    )}

    {/* Nome do produto */}
    <p className="text-xs text-foreground line-clamp-2">
      {p.name}
    </p>

    {/* Preço */}
    <p className="text-sm font-semibold">
      R$ {p.price.toFixed(2)}
    </p>
  </Link>
))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "description" && (
        <ProductDescriptionSection
          description={product.description}
          productDescription={product.productDescription}
          relatedProducts={relatedProducts}
        />
      )}

      {activeTab === "reviews" && (
        <ProductReviews
          productSlug={slug || ""}
          stats={reviewsData.stats}
          reviews={reviewsData.reviews}
          filterTags={reviewsData.filterTags}
          storeName={storeConfig.name}
          storeLogo={storeConfig.logo}
          variant="full"
        />
      )}

      {activeTab === "recommendations" && (
        <div className="p-4">
          <h3 className="font-medium text-foreground mb-4">Recomendado para você</h3>
          <div className="grid grid-cols-2 gap-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} variant="grid" />
            ))}
          </div>
        </div>
      )}

      <ProductBottomBar 
        product={product} 
        onAddToCart={() => setShowCartModal(true)} 
      />

      <CartModal
        product={product}
        isOpen={showCartModal}
        onClose={() => setShowCartModal(false)}
      />
    </div>
  );
};

export default ProductPage;
