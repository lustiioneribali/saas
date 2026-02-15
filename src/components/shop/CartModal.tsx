import { useState } from "react";
import { X, Minus, Plus, Truck } from "lucide-react";
import type { Product, ProductVariant } from "@/data/products/types";
import { useCart } from "@/contexts/CartContext";

interface CartModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const CartModal = ({ product, isOpen, onClose }: CartModalProps) => {
  const { addToCart, openCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants[0] || null
  );
  const [quantity, setQuantity] = useState(1);

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  };

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  if (!isOpen) return null;

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
    onClose();
    openCart();
  };


  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-foreground/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl animate-slide-up max-h-[80vh] overflow-y-auto">
        {/* Product Info */}
        <div className="flex gap-3 p-4 border-b border-border">
          <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={selectedVariant?.image || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded">
                -{discount}%
              </span>
              <span className="tiktok-price text-xl">R$ {formatPrice(product.price)}</span>
              <span className="text-tiktok-green">✓</span>
            </div>
            <p className="tiktok-price-original">R$ {formatPrice(product.originalPrice)}</p>
            {product.freeShipping && (
              <div className="flex items-center gap-1 mt-1 text-tiktok-green text-sm">
                <Truck className="w-4 h-4" />
                Frete grátis
              </div>
            )}
          </div>
          <button onClick={onClose} className="p-1 self-start">
            <X className="w-6 h-6 text-muted-foreground" />
          </button>
        </div>

        {/* Variants */}
        {product.variants.length > 0 && (
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-medium text-foreground mb-3">
              Cor ({product.variants.length})
            </h3>
            <div className="flex gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`flex flex-col items-center gap-2 p-2 rounded-lg border-2 transition-colors ${
                    selectedVariant?.id === variant.id
                      ? "border-foreground"
                      : "border-border"
                  }`}
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden">
                    <img
                      src={variant.image}
                      alt={variant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs text-foreground">{variant.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Quantidade</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded bg-secondary flex items-center justify-center"
              >
                <Minus className="w-4 h-4 text-foreground" />
              </button>
              <span className="text-foreground font-medium w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded bg-secondary flex items-center justify-center"
              >
                <Plus className="w-4 h-4 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 pb-8">
          <button
            onClick={handleAddToCart}
            className="w-full bg-primary text-primary-foreground py-4 rounded-full font-medium text-center"
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </div>
  );
};
