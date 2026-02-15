import { useNavigate } from "react-router-dom";
import { X, Minus, Plus, Trash2, Truck, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { storeConfig } from "@/data/storeData";

export const CartDrawer = () => {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  };

  const handleCheckout = () => {
    if (!items.length) return;
    closeCart();
    navigate("/checkout");
  };



  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-foreground/50"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl animate-slide-up max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <img 
              src={storeConfig.logo} 
              alt={storeConfig.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <h2 className="font-bold text-foreground">Carrinho</h2>
              <p className="text-xs text-muted-foreground">{items.length} item(s)</p>
            </div>
          </div>
          <button onClick={closeCart} className="p-2">
            <X className="w-6 h-6 text-muted-foreground" />
          </button>
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center py-12 px-4">
            <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
            <p className="text-lg font-medium text-foreground mb-1">Carrinho vazio</p>
            <p className="text-sm text-muted-foreground text-center">
              Adicione produtos para continuar comprando
            </p>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="flex-1 overflow-y-auto divide-y divide-border">
              {items.map((item, index) => {
                const discount = Math.round((1 - item.product.price / item.product.originalPrice) * 100);
                
                return (
                  <div key={`${item.product.slug}-${item.variant?.id || index}`} className="p-4">
                    <div className="flex gap-3">
                      {/* Product Image */}
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                        <img
                          src={item.variant?.image || item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground line-clamp-2 mb-1">
                          {item.product.name}
                        </p>
                        {item.variant && (
                          <p className="text-xs text-muted-foreground mb-1">
                            {item.variant.name}
                          </p>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="bg-primary text-primary-foreground text-[10px] px-1 py-0.5 rounded">
                            -{discount}%
                          </span>
                          <span className="font-bold text-primary text-sm">
                            R$ {formatPrice(item.product.price)}
                          </span>
                        </div>
                        {item.product.freeShipping && (
                          <div className="flex items-center gap-1 mt-1 text-tiktok-green text-xs">
                            <Truck className="w-3 h-3" />
                            Frete grátis
                          </div>
                        )}
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={() => removeFromCart(item.product.slug, item.variant?.id)}
                        className="p-1 self-start text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-end mt-3 gap-3">
                      <button
                        onClick={() => updateQuantity(item.product.slug, item.quantity - 1, item.variant?.id)}
                        className="w-8 h-8 rounded bg-secondary flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4 text-foreground" />
                      </button>
                      <span className="text-foreground font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.slug, item.quantity + 1, item.variant?.id)}
                        className="w-8 h-8 rounded bg-secondary flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4 text-foreground" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t border-border p-4 pb-8 bg-background">
              {/* Total */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-foreground">Total</span>
                <span className="text-xl font-bold text-primary">
                  R$ {formatPrice(totalPrice)}
                </span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-primary text-primary-foreground py-4 rounded-full font-medium text-center"
              >
                Finalizar compra
              </button>

              {/* Clear Cart */}
              <button
                onClick={clearCart}
                className="w-full text-muted-foreground text-sm py-2 mt-2"
              >
                Limpar carrinho
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
