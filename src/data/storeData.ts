// =====================================================
// CONFIGURAÇÃO DA LOJA - PERSONALIZE AQUI
// =====================================================
// Este arquivo contém apenas as configurações da loja e categorias.
// Os produtos agora ficam em arquivos separados em src/data/products/
// =====================================================

export interface StoreConfig {
  name: string;
  logo: string;
  totalSales: string;
  coupon: {
    title: string;
    description: string;
    minValue: string;
  };
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  image: string;
  productCount: number;
}

// =====================================================
// CONFIGURAÇÃO DA LOJA
// =====================================================
export const storeConfig: StoreConfig = {
  name: "VERDE LAR",
  logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
  totalSales: "20,6 mil",
  coupon: {
    title: "Cupom de envio",
    description: "em pedidos acima de",
    minValue: "R$ 109",
  },
};

// =====================================================
// CATEGORIAS - ADICIONE/EDITE SUAS CATEGORIAS AQUI
// =====================================================
export const categories: Category[] = [
  {
    id: "1",
    slug: "Casa-e-cozinha",
    name: "Casa-e-cozinha",
    image: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932070/CREME---3-site_303f56de-6d59-4005-8187-9ffc0ae6a053_ywgkxg.webp",
    productCount: 1,
  },

];

// Função auxiliar para obter categoria por slug
export const getCategoryBySlug = (slug: string) => {
  return categories.find((c) => c.slug === slug);
};

// =====================================================
// RE-EXPORTAR PRODUTOS DA NOVA ESTRUTURA MODULAR
// =====================================================
export {
  allProducts as products,
  getProductBySlug,
  getProductsByCategory,
  getFlashSaleProducts,
  getTopProducts,
  getNewReleases,
  getRecommendedProducts,
  getProductsBySlugs,
  flashSaleProductSlugs,
  topProductSlugs,
  newReleaseSlugs,
  recommendedProductSlugs,
} from './products';

export type {
  Product,
  ProductVariant,
  CreatorVideo,
  CustomerReview,
  BrandInfo,
} from './products';
