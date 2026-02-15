// =====================================================
// PRODUTO: Politriz Elétrica Nakasaki
// ARQUIVO: politriz-eletrica.ts
// SLUG: politriz-eletrica
// =====================================================

import { Product } from './types';

const produto: Product = {
  id: "5",
  slug: "politriz-eletrica",
  name: "Politriz Elétrica Nakasaki Nk6010 850w De Mão 4500rpm - Azul",
  description: "Politriz profissional para acabamento perfeito em veículos e superfícies.",
  
  images: [
    "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/politriz~tplv-vl4ouo7i6n-origin-image.image",
  ],
  
  price: 89.55,
  originalPrice: 299.90,
  discount: "25% OFF",
  installments: "",
  
  rating: 4.3,
  reviews: 45,
  sold: 14,
  
  freeShipping: false,
  shippingDate: "27 de jan - 2 de fev",
  shippingCost: "R$ 20,00",
  
  checkoutUrl: "https://checkout.exemplo.com/produto-5",
  
  isFlashSale: false,
  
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
