// =====================================================
// PRODUTO: Cadeira de Escritório Presidente
// ARQUIVO: cadeira-escritorio.ts
// SLUG: cadeira-escritorio-presidente
// =====================================================

import { Product } from './types';

const produto: Product = {
  id: "3",
  slug: "cadeira-escritorio-presidente",
  name: "Cadeira De Escritório Presidente...",
  description: "Cadeira ergonômica de alta qualidade para escritório.",
  
  images: [
    "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/cadeira1~tplv-vl4ouo7i6n-origin-image.image",
  ],
  
  price: 374.90,
  originalPrice: 499.90,
  discount: "10% OFF",
  installments: "6x sem juros",
  
  rating: 4.5,
  reviews: 320,
  sold: 1228,
  
  freeShipping: true,
  shippingDate: "27 de jan - 2 de fev",
  shippingCost: "R$ 45,00",
  
  checkoutUrl: "https://checkout.exemplo.com/produto-3",
  
  isFlashSale: true,
  flashSaleProgress: 60,
  
  category: "moveis",
  
  variants: [
    { id: "v1", name: "Preto", image: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/cadeirav1~tplv-vl4ouo7i6n-origin-image.image" },
  ],
  
  creatorVideos: [],
  customerReviews: [],
  
  brand: { 
    name: "VERDE LAR", 
    logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", 
    totalSales: "20,6 mil" 
  },
};

export default produto;
