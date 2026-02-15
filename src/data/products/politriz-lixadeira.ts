// =====================================================
// PRODUTO: Politriz Lixadeira 1200w
// ARQUIVO: politriz-lixadeira.ts
// SLUG: politriz-lixadeira-1200w
// =====================================================

import { Product } from './types';

const produto: Product = {
  id: "7",
  slug: "politriz-lixadeira-1200w",
  name: "Politriz Lixadeira 1200w Multifunções Automotiva 7 Polegadas Amarelo",
  description: "Ferramenta multifunção para acabamento profissional.",
  
  images: [
    "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/lixadeira~tplv-vl4ouo7i6n-origin-image.image",
  ],
  
  price: 254.90,
  originalPrice: 349.90,
  discount: "25% OFF",
  installments: "",
  
  rating: 4.7,
  reviews: 67,
  sold: 234,
  
  freeShipping: true,
  shippingDate: "27 de jan - 2 de fev",
  shippingCost: "R$ 0,00",
  
  checkoutUrl: "https://checkout.exemplo.com/produto-7",
  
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
