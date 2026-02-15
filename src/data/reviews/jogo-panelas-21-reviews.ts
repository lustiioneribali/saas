// =====================================================
// AVALIAÇÕES: Jogo Panelas 21 Peças
// ARQUIVO: jogo-panelas-21-reviews.ts
// =====================================================

import { ReviewPage } from './types';

const avaliacoes: ReviewPage = {
  stats: {
    averageRating: 4.8,
    totalReviews: 890,
    ratingBreakdown: {
      5: 720,
      4: 130,
      3: 30,
      2: 8,
      1: 2,
    },
    withImages: 534,
    withVideos: 89,
  },
  
  filterTags: [
    { id: "all", label: "Todas", count: 890 },
    { id: "images", label: "Inclui imagens ou vídeos", count: 534 },
    { id: "5stars", label: "5 ★", count: 720 },
    { id: "4stars", label: "4 ★", count: 130 },
    { id: "quality", label: "Excelente qualidade", count: 356 },
  ],
  
  reviews: [
    {
      id: "r1",
      userName: "Luciana Alves",
      avatar: "https://i.pravatar.cc/50?img=25",
      rating: 5,
      variant: "Vermelho",
      comment: "Absolutamente maravilhoso! O conjunto de 21 peças é super completo. Cada panela tem um tamanho diferente que atende todas as necessidades da cozinha. Recomendo!",
      date: "14 de jan",
      likes: 189,
      helpfulCount: 72,
      isVerifiedPurchase: true,
      images: [
        { id: "img1", url: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/jogo21-review1~tplv-vl4ouo7i6n-origin-image.image" },
      ],
      replies: [],
    },
    {
      id: "r2",
      userName: "Pedro Henrique",
      avatar: "https://i.pravatar.cc/50?img=33",
      rating: 5,
      variant: "Vermelho",
      comment: "Excelente custo-benefício! São 21 peças de alta qualidade por um preço muito justo. O antiaderente funciona perfeitamente, nada gruda!",
      date: "11 de jan",
      likes: 145,
      helpfulCount: 58,
      isVerifiedPurchase: true,
      images: [],
      replies: [
        {
          id: "reply1",
          authorName: "VERDE LAR",
          authorAvatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
          isSeller: true,
          comment: "Obrigado pela avaliação! Ficamos muito felizes em saber que você aprovou o produto!",
          date: "12 de jan",
        },
      ],
    },
    {
      id: "r3",
      userName: "Camila Rodrigues",
      avatar: "https://i.pravatar.cc/50?img=28",
      rating: 4,
      variant: "Vermelho",
      comment: "Muito bom o conjunto! Só achei que poderia vir com mais frigideiras, mas no geral estou satisfeita.",
      date: "8 de jan",
      likes: 78,
      helpfulCount: 31,
      isVerifiedPurchase: true,
      images: [
        { id: "img2", url: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/jogo21-review2~tplv-vl4ouo7i6n-origin-image.image" },
      ],
      replies: [],
    },
  ],
};

export default avaliacoes;
