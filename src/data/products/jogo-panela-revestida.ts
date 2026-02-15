// =====================================================
// PRODUTO: Jogo de Panela Revestida
// ARQUIVO: jogo-panela-revestida.ts
// SLUG: jogo-panela-revestida
// =====================================================

import { Product } from './types';

const produto: Product = {
  id: "8",
  slug: "jogo-panela-revestida",
  name: "Jogo de Panela Revestid...",
  description: "Conjunto de panelas com revestimento premium.",
  
  images: [
    "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/panelarest~tplv-vl4ouo7i6n-origin-image.image",
  ],
  
  price: 478.40,
  originalPrice: 529.90,
  discount: "10% OFF",
  installments: "",
  
  rating: 4.2,
  reviews: 41,
  sold: 41,
  
  freeShipping: false,
  shippingDate: "27 de jan - 2 de fev",
  shippingCost: "R$ 38,00",
  
  checkoutUrl: "https://checkout.exemplo.com/produto-8",
  
  isFlashSale: false,
  
  category: "utensilios-de-cozinha",
  
  variants: [],
  creatorVideos: [],
  customerReviews: [],
  
  brand: { 
    name: "VERDE LAR", 
    logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", 
    totalSales: "20,6 mil" 
  },
};

export default produto;
