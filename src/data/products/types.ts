// =====================================================
// TIPOS DE PRODUTO - NÃO MODIFICAR
// =====================================================

export interface ProductVariant {
  id: string;
  name: string;
  image: string;
}

export interface CreatorVideo {
  id: string;
  thumbnail: string;
  creatorName: string;
  creatorAvatar: string;
}

export interface CustomerReview {
  id: string;
  userName: string;
  avatar: string;
  rating: number;
  variant: string;
  comment: string;
  images?: string[];
  videos?: string[];
}

export interface BrandInfo {
  name: string;
  logo: string;
  totalSales: string;
}

// ===== NOVA ESTRUTURA DE DESCRIÇÃO =====
export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductHighlight {
  icon?: string;  // Emoji ou URL de ícone
  title: string;
  description: string;
}

export interface ProductDescriptionImage {
  id: string;
  url: string;
  alt?: string;
}

export interface ProductDescription {
  // Texto curto exibido na visão geral
  shortDescription: string;
  
  // Texto completo da descrição
  fullDescription: string;
  
  // Lista de especificações técnicas
  specifications: ProductSpecification[];
  
  // Destaques/benefícios do produto
  highlights: ProductHighlight[];
  
  // Imagens da descrição (fotos detalhadas)
  descriptionImages: ProductDescriptionImage[];
  
  // Informações adicionais (garantia, cuidados, etc.)
  additionalInfo?: string;
  
  // O que vem na caixa
  packageContents?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;  // Mantido para compatibilidade
  productDescription?: ProductDescription;  // Nova estrutura detalhada
  images: string[];
  price: number;
  originalPrice: number;
  discount: string;
  installments: string;
  rating: number;
  reviews: number;
  sold: number;
  freeShipping: boolean;
  shippingDate: string;
  shippingCost: string;
  checkoutUrl: string;
  isFlashSale: boolean;
  flashSaleProgress?: number;
  category: string;
  variants: ProductVariant[];
  creatorVideos: CreatorVideo[];
  customerReviews: CustomerReview[];
  brand: BrandInfo;
}
