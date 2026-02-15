// =====================================================
// REGISTRO DE AVALIAÇÕES - VINCULE AVALIAÇÕES AOS PRODUTOS
// =====================================================
// 
// Para adicionar avaliações a um produto:
// 1. Crie um arquivo de avaliações (ex: meu-produto-reviews.ts)
// 2. Importe o arquivo abaixo
// 3. Adicione a entrada no objeto reviewsRegistry usando o SLUG do produto
//
// =====================================================

import { ReviewPage } from './types';

// Importar arquivos de avaliações
import kitPanelasPremiumReviews from './kit-panelas-premium-reviews';
import jogoPanelas21Reviews from './jogo-panelas-21-reviews';
import conjuntoFacasReviews from './conjunto-facas-reviews';
import jogoPanelasCoziluxReviews from './jogo-panelas-cozilux-reviews';
import jogoPanelasBrinoxReviews from './jogo-panelas-brinox-reviews';
import defaultReviews from './default-reviews';

// =====================================================
// REGISTRO DE AVALIAÇÕES POR PRODUTO
// Chave: slug do produto | Valor: arquivo de avaliações
// =====================================================
const reviewsRegistry: Record<string, ReviewPage> = {
  'kit-panelas-premium-18-pecas': kitPanelasPremiumReviews,
  'jogo-panelas-antiaderente-21-pecas': jogoPanelas21Reviews,
  'conjunto-facas-inox-6-pecas': conjuntoFacasReviews,
  'jogo-panelas-cozilux-linen-ceramic': jogoPanelasCoziluxReviews,
  'jogo-panelas-brinox-carbon-ceramic-life': jogoPanelasBrinoxReviews,
  // Adicione mais produtos aqui:
  // 'slug-do-produto': arquivoDeAvaliacoes,
};

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

// Buscar avaliações por slug do produto
export const getReviewsByProductSlug = (productSlug: string): ReviewPage => {
  return reviewsRegistry[productSlug] || defaultReviews;
};

// Verificar se produto tem avaliações
export const hasReviews = (productSlug: string): boolean => {
  const reviews = reviewsRegistry[productSlug];
  return reviews !== undefined && reviews.reviews.length > 0;
};

// Buscar estatísticas de avaliações
export const getReviewStats = (productSlug: string) => {
  const reviews = getReviewsByProductSlug(productSlug);
  return reviews.stats;
};

// Buscar avaliações filtradas
export const getFilteredReviews = (
  productSlug: string, 
  filter: string = 'all',
  limit?: number
) => {
  const reviewPage = getReviewsByProductSlug(productSlug);
  let filteredReviews = [...reviewPage.reviews];
  
  switch (filter) {
    case 'images':
      filteredReviews = filteredReviews.filter(r => r.images.length > 0);
      break;
    case '5stars':
      filteredReviews = filteredReviews.filter(r => r.rating === 5);
      break;
    case '4stars':
      filteredReviews = filteredReviews.filter(r => r.rating === 4);
      break;
    case '3stars':
      filteredReviews = filteredReviews.filter(r => r.rating === 3);
      break;
    case '2stars':
      filteredReviews = filteredReviews.filter(r => r.rating === 2);
      break;
    case '1stars':
      filteredReviews = filteredReviews.filter(r => r.rating === 1);
      break;
    default:
      // 'all' - retorna todas
      break;
  }
  
  if (limit) {
    return filteredReviews.slice(0, limit);
  }
  
  return filteredReviews;
};

// Re-exportar tipos
export type { 
  ReviewPage, 
  Review, 
  ReviewStats, 
  ReviewImage, 
  ReviewReply,
  ReviewFilterTag 
} from './types';
