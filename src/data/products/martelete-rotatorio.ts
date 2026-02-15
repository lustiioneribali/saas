// =====================================================
// PRODUTO: Martelete Rotatório Rompedor
// ARQUIVO: martelete-rotatorio.ts
// SLUG: martelete-rotatorio
// =====================================================

import { Product } from './types';

const produto: Product = {
  id: "4",
  slug: "martelete-rotatorio",
  name: "Martelete Rotatório Rompedor de...",
  description: "Ferramenta profissional de alta potência para trabalhos pesados.",
  
  images: [
    "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/martelete~tplv-vl4ouo7i6n-origin-image.image",
  ],
  
  price: 206.91,
  originalPrice: 399.90,
  discount: "10% OFF",
  installments: "6x sem juros",
  
  rating: 4.6,
  reviews: 150,
  sold: 520,
  
  freeShipping: false,
  shippingDate: "27 de jan - 2 de fev",
  shippingCost: "R$ 25,00",
  
  checkoutUrl: "https://checkout.exemplo.com/produto-4",
  
  isFlashSale: true,
  flashSaleProgress: 48,
  
  category: "ferramentas-e-hardware",
  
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
