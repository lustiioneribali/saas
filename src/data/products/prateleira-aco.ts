// =====================================================
// PRODUTO: Prateleira de Aço Dobrável
// ARQUIVO: prateleira-aco.ts
// SLUG: prateleira-aco-dobravel
// =====================================================

import { Product } from './types';

const produto: Product = {
  id: "6",
  slug: "prateleira-aco-dobravel",
  name: "Prateleira de Aço Dobrável com Rodinhas–Estante Organizador 3 Ní...",
  description: "Estante organizadora versátil para qualquer ambiente.",
  
  images: [
    "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/prateleira~tplv-vl4ouo7i6n-origin-image.image",
  ],
  
  price: 164.90,
  originalPrice: 239.90,
  discount: "25% OFF",
  installments: "",
  
  rating: 4.4,
  reviews: 89,
  sold: 156,
  
  freeShipping: false,
  shippingDate: "27 de jan - 2 de fev",
  shippingCost: "R$ 35,00",
  
  checkoutUrl: "https://checkout.exemplo.com/produto-6",
  
  isFlashSale: false,
  
  category: "moveis",
  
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
