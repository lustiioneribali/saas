// =====================================================
// TEMPLATE DE AVALIAÇÕES - COPIE PARA CRIAR NOVAS
// =====================================================
// 
// INSTRUÇÕES:
// 1. Copie este arquivo e renomeie: nome-produto-reviews.ts
// 2. Preencha as avaliações
// 3. Importe em src/data/reviews/index.ts
// 4. Adicione ao reviewsRegistry com o slug do produto
//
// =====================================================

import { ReviewPage } from './types';

const avaliacoes: ReviewPage = {
  // ===== ESTATÍSTICAS =====
  stats: {
    averageRating: 0,        // Média de 0 a 5
    totalReviews: 0,         // Total de avaliações
    ratingBreakdown: {
      5: 0,                  // Quantidade de 5 estrelas
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    },
    withImages: 0,           // Avaliações com imagens
    withVideos: 0,           // Avaliações com vídeos
  },
  
  // ===== TAGS DE FILTRO =====
  filterTags: [
    { id: "all", label: "Todas", count: 0 },
    { id: "images", label: "Inclui imagens ou vídeos", count: 0 },
    { id: "5stars", label: "5 ★", count: 0 },
    // Adicione mais tags customizadas
  ],
  
  // ===== AVALIAÇÕES =====
  reviews: [
    // Copie e cole este bloco para cada avaliação
    // {
    //   id: "r1",                     // ID único
    //   userName: "Nome do Cliente",
    //   avatar: "URL_AVATAR",
    //   rating: 5,                    // 1 a 5
    //   variant: "Cor/Modelo",        // Variante comprada
    //   comment: "Comentário...",
    //   date: "1 de jan",
    //   likes: 0,                     // Curtidas
    //   helpfulCount: 0,              // "Útil" clicks
    //   isVerifiedPurchase: true,     // Compra verificada
    //   images: [
    //     { id: "img1", url: "URL_IMAGEM" },
    //   ],
    //   replies: [
    //     {
    //       id: "reply1",
    //       authorName: "Nome da Loja",
    //       authorAvatar: "URL_LOGO",
    //       isSeller: true,
    //       comment: "Resposta...",
    //       date: "2 de jan",
    //     },
    //   ],
    // },
  ],
};

export default avaliacoes;
