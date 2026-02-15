import { createContext, useContext, useState, ReactNode } from "react";
import { Product, ProductVariant } from "@/data/products/types";

export interface CartItem {
  product: Product;
  variant: ProductVariant | null;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, variant: ProductVariant | null, quantity: number) => void;
  removeFromCart: (productSlug: string, variantId?: string) => void;
  updateQuantity: (productSlug: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

const addToCart = (product: Product, variant: ProductVariant | null, quantity: number) => {
  if (quantity <= 0) return;

  const variantId = variant?.id ?? "no-variant";

  setItems((prev) => {
    const existingIndex = prev.findIndex((item) => {
      const itemVariantId = item.variant?.id ?? "no-variant";
      return item.product.slug === product.slug && itemVariantId === variantId;
    });

    if (existingIndex > -1) {
      const updated = [...prev];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity,
      };
      return updated;
    }

    return [...prev, { product, variant, quantity }];
  });
};


  const removeFromCart = (productSlug: string, variantId?: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.slug === productSlug && item.variant?.id === variantId)
      )
    );
  };

  const updateQuantity = (productSlug: string, quantity: number, variantId?: string) => {
    if (quantity <= 0) {
      removeFromCart(productSlug, variantId);
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.product.slug === productSlug && item.variant?.id === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
