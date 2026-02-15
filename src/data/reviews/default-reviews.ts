// =====================================================
// AVALIAÇÕES PADRÃO - Usado quando produto não tem avaliações
// =====================================================

import { ReviewPage } from './types';

const avaliacoesPadrao: ReviewPage = {
  stats: {
    averageRating: 0,
    totalReviews: 0,
    ratingBreakdown: {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    },
    withImages: 0,
    withVideos: 0,
  },
  
  filterTags: [
    { id: "all", label: "Todas", count: 0 },
  ],
  
  reviews: [],
};

export default avaliacoesPadrao;
