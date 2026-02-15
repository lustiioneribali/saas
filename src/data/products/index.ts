import { Product } from './types';

// Produtos existentes
import kitPanelasPremium from './kit-panelas-premium';
import jogoPanelas21Pecas from './jogo-panelas-21-pecas';
import cadeiraEscritorio from './cadeira-escritorio';
import marteleteRotatorio from './martelete-rotatorio';
import politrizEletrica from './politriz-eletrica';
import prateleiraAco from './prateleira-aco';
import politrizLixadeira from './politriz-lixadeira';
import jogoPanelaRevestida from './jogo-panela-revestida';
import conjuntoFacas6Pecas from './conjunto-facas-6-pecas';
import jogoPanelasCoziluxLinen from './jogo-panelas-cozilux-linen';
import jogoPanelasBrinoxCarbon from './jogo-panelas-brinox-carbon';

// Novos produtos do CSV
import pendenteRusticoCorda from './pendente-rustico-corda';
import lustreRustico120mFolhagem from './lustre-rustico-120m-folhagem';
import lustreRusticoIndustrialMarrom from './lustre-rustico-industrial-marrom';
import lustreRusticoIndustrialMadeira from './lustre-rustico-industrial-madeira';
import mesaIndustrial6Cadeiras from './mesa-industrial-6-cadeiras';
import lareiraEcologicaMarrom from './lareira-ecologica-marrom';
import jogoMesa6Cadeiras from './jogo-mesa-6-cadeiras';
import jogoMesa8Cadeiras from './jogo-mesa-8-cadeiras';
import banquetaZ from './banqueta-z';
import banquetaZ75cm from './banqueta-z-75cm';
import lareiraEcologicaMogno from './lareira-ecologica-mogno';
import lustreIndustrialPreto from './lustre-industrial-preto';
import lustrePerobaRosa2 from './lustre-peroba-rosa-2';
import cadeiraLuna from './cadeira-luna';
import lustreRusticoPerobaRosa from './lustre-rustico-peroba-rosa';
import penduradorFerradura from './pendurador-ferradura';
import lustrePendente120cm from './lustre-pendente-120cm';
import lustrePerobaRosa1 from './lustre-peroba-rosa-1';
import lustreCordasLed from './lustre-cordas-led';
import luminariaRusticaX from './luminaria-rustica-x';
import lustrePerobaRosaPendente from './lustre-peroba-rosa-pendente';
import pendenteJabuticabaAnke from './pendente-jabuticaba-anke';
import portaChapeuRustico from './porta-chapeu-rustico';

export const HIDDEN_PRODUCTS = new Set<Product>([
  kitPanelasPremium,
  conjuntoFacas6Pecas,
  jogoPanelasCoziluxLinen,
  jogoPanelasBrinoxCarbon,
]);

export const RAW_PRODUCTS: Product[] = [
  kitPanelasPremium,
  conjuntoFacas6Pecas,
  jogoPanelasCoziluxLinen,
  jogoPanelasBrinoxCarbon,
  // Novos produtos
  portaChapeuRustico,
  mesaIndustrial6Cadeiras,
  lareiraEcologicaMarrom,
  jogoMesa6Cadeiras,
  jogoMesa8Cadeiras,
  banquetaZ,
  pendenteRusticoCorda,
  banquetaZ75cm,
  lareiraEcologicaMogno,
  lustreIndustrialPreto,
  lustrePerobaRosa2,
  cadeiraLuna,
  lustreRusticoIndustrialMarrom,
  lustreRusticoPerobaRosa,
  penduradorFerradura,
  lustrePendente120cm,
  lustrePerobaRosa1,
  lustreCordasLed,
  luminariaRusticaX,
  lustreRusticoIndustrialMadeira,
  lustrePerobaRosaPendente,
  pendenteJabuticabaAnke,
  lustreRustico120mFolhagem,
];

export const allProducts: Product[] = RAW_PRODUCTS.filter(
  (p) => !HIDDEN_PRODUCTS.has(p)
);

// =====================================================
// CONFIGURAÇÃO DAS SEÇÕES
// =====================================================

export const flashSaleProductSlugs: string[] = [
  'lustre-pendente-estilo-industrial-preto-fosco-verde-lar-127-220v-preto',
  'lustre-rustico-estilo-industrial-de-madeira-127-220v-marrom',
  'lustre-rustico-peroba-rosa-madeira-demolicao-127-220v-marrom',
  'lustre-cordas-pendente-rustico-com-led-madeira-peroba-rosa-127-220v-preto',
  'pendente-lustre-luminaria-jabuticaba-anke-aluminio',
  'lustre-pendente-peroba-rosa-madeira-demolicao-120cm-127-220v-preto',
];

export const topProductSlugs: string[] = [
  'pendente-lustre-luminaria-jabuticaba-anke-aluminio',
  'lustre-cordas-pendente-rustico-com-led-madeira-peroba-rosa-127-220v-preto',
  'lareira-ecologica-com-pedras-brancas-verde-lar-1-l-marrom',
  'cadeira-luna-area-externa-corda-nautica-preto',
];

export const newReleaseSlugs: string[] = [
  'lustre-rustico-de-madeira-1-20m-estilo-industrial-com-correntes-e-folhagem-decorativa',
  'banqueta-z-75-cm-de-altura-verde-lar-pintura-eletrostatica-preto',
  'jogo-de-mesa-peroba-rosa-6-cadeiras-corda-nautica-preto',
  'porta-chapeu-rustico-peroba-ferradura-madeira',
];

export const recommendedProductSlugs: string[] = [
  'mesa-industrial-peroba-rosa-com-6-cadeiras-corda-nautica-preto-trancado',
  'jogo-de-mesa-peroba-rosa-8-cadeiras-corda-nautica-preto',
  'lareira-ecologica-com-pedras-brancas-frete-gratis-1-l-mogno',
  'pedurador-ferradura-suporte-2-chapeus-e-traias-rustico-natural',
  'luminaria-rustica-em-x-estilo-industrial-127-220v-marrom',
  'pendente-rustico-madeira-demolicao-com-corda-127-220v-madeira',
];

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

export const getProductBySlug = (slug: string): Product | undefined => {
  return allProducts.find(p => p.slug === slug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return allProducts.filter(p => p.category === categorySlug);
};

export const getProductsBySlugs = (slugs: string[]): Product[] => {
  return slugs
    .map(slug => getProductBySlug(slug))
    .filter((p): p is Product => p !== undefined);
};

export const getFlashSaleProducts = (): Product[] => {
  return getProductsBySlugs(flashSaleProductSlugs);
};

export const getTopProducts = (): Product[] => {
  return getProductsBySlugs(topProductSlugs);
};

export const getNewReleases = (): Product[] => {
  return getProductsBySlugs(newReleaseSlugs);
};

export const getRecommendedProducts = (): Product[] => {
  return getProductsBySlugs(recommendedProductSlugs);
};

export type { Product, ProductVariant, CreatorVideo, CustomerReview, BrandInfo } from './types';
