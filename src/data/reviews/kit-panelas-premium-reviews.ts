// =====================================================
// AVALIAÇÕES: Kit Panelas Premium 18 Peças
// ARQUIVO: kit-panelas-premium-reviews.ts
// =====================================================
// Este arquivo contém todas as avaliações do produto
// Para adicionar mais avaliações, adicione itens ao array "reviews"

import { ReviewPage } from './types';

const avaliacoes: ReviewPage = {
  // ===== ESTATÍSTICAS GERAIS =====
  stats: {
    averageRating: 4.7,
    totalReviews: 1100,
    ratingBreakdown: {
      5: 850,
      4: 180,
      3: 50,
      2: 15,
      1: 5,
    },
    withImages: 746,
    withVideos: 124,
  },
  
  // ===== TAGS DE FILTRO =====
  filterTags: [
    { id: "all", label: "Todas", count: 1100 },
    { id: "images", label: "Inclui imagens ou vídeos", count: 746 },
    { id: "5stars", label: "5 ★", count: 850 },
    { id: "4stars", label: "4 ★", count: 180 },
    { id: "3stars", label: "3 ★", count: 50 },
    { id: "quality", label: "Boa qualidade", count: 423 },
    { id: "size", label: "Tamanho perfeito", count: 312 },
    { id: "delivery", label: "Entrega rápida", count: 287 },
  ],
  
  // ===== LISTA DE AVALIAÇÕES =====
  reviews: [
    {
      id: "r1",
      userName: "Rita Machado",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936159/341512965_556671783178408_4262265195366245112_n_jqhs58.jpg",
      rating: 5,
      variant: "Creme",
      comment: "Minha esposa amou as panelas e acessórios, na verdade me surpreendeu a qualidade e os tamanhos, A frigideira é enorme e com tampa. As tampas tem medidor de temperatura. Enfim, Recomendo demais! O revestimento cerâmico é excelente, nada gruda e é muito fácil de limpar. Podem comprar sem receio algum.",
      date: "15 de jan",
      likes: 234,
      helpfulCount: 89,
      isVerifiedPurchase: true,
      images: [
        { id: "img1", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936520/1.1_ljtusp.jpg" },
        { id: "img2", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936523/1_tv3tj4.jpg" },
        { id: "img2", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936518/1.2_lgdjls.jpg" },
        { id: "img2", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936515/1.3_rjazzs.jpg" },

        
      ],
      replies: [
        {
          id: "reply1",
          authorName: "VERDE LAR",
          authorAvatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
          isSeller: true,
          comment: "Muito obrigado pela avaliação! Ficamos felizes que você e sua esposa estejam satisfeitos com o produto. Qualquer dúvida, estamos à disposição!",
          date: "16 de jan",
        },
      ],
    },
    {
      id: "r2",
      userName: "Leila Fátima",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936024/211968201_348937609977668_8994436853018129573_n_jwwfgm.jpg",
      rating: 5,
      variant: "Vermelho",
      comment: "Tamanho: São grandes, excelentes \nDesign: Lindas, pesadas  \nCaracterísticas: Me surpreendi muitooo! Postei até no insta e uma amiga disse que pagou 1.000$ e eu 340 nas mesmas panelas  \nMaterial: Muito boa! Pode confiar, vcs vão amar vermelha, bege da minha mãe.  \nAmbas são lindas e de qualidade! Só vai",
      date: "12 de jan",
      likes: 156,
      helpfulCount: 67,
      isVerifiedPurchase: true,
      images: [
        { id: "img3", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936508/2.1_phettz.jpg" },
        { id: "img3", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936505/2.2_sjvfdz.jpg" },
        { id: "img3", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936510/2_ifseke.jpg" },
      ],
      replies: [],
    },
    {
      id: "r3",
      userName: "Fernanda Costa",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768935943/436300544_10161729113887387_1296893243043830415_n_ngtlkw.jpg",
      rating: 4,
      variant: "Creme",
      comment: "Gostei muito das panelas, são lindas e funcionais. O único ponto é que demorou um pouco mais do que o esperado para chegar, mas valeu a pena a espera. A qualidade é realmente premium.",
      date: "10 de jan",
      likes: 89,
      helpfulCount: 34,
      isVerifiedPurchase: true,
      images: [],
      replies: [],
    },
    {
      id: "r4",
      userName: "Carla Oliveira",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936024/211968201_348937609977668_8994436853018129573_n_jwwfgm.jpg",
      rating: 5,
      variant: "Vermelho",
      comment: "Simplesmente perfeito! Cozinha que é uma beleza, nada gruda e o melhor: o visual é incrível. Minha cozinha ficou outra depois dessas panelas. Super recomendo!",
      date: "8 de jan",
      likes: 203,
      helpfulCount: 78,
      isVerifiedPurchase: true,
      images: [
        { id: "img4", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936498/3_kklb6x.webp" },
        { id: "img5", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936495/3.1_rn8l5l.webp" },
      ],
      replies: [
        {
          id: "reply2",
          authorName: "VERDE LAR",
          authorAvatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
          isSeller: true,
          comment: "Que alegria ler isso! Obrigado por compartilhar sua experiência. Boas receitas! 🍳",
          date: "9 de jan",
        },
      ],
    },
    {
      id: "r5",
      userName: "Fernanda Lima",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934704/468962952_122200448456196957_9124660232741711835_n_mtaq8t.jpg",
      rating: 5,
      variant: "Creme",
      comment: "Chegou antes do prazo! Embalagem super segura, nenhuma peça veio danificada. As panelas são pesadas (boa qualidade) e o acabamento é impecável. Estou muito satisfeita com a compra.",
      date: "5 de jan",
      likes: 145,
      helpfulCount: 56,
      isVerifiedPurchase: true,
      images: [
        { id: "img7", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936492/4_iebryi.webp" },
      ],
      replies: [],
    },
    {
      id: "r6",
      userName: "Roberto Santos",
      avatar: "https://i.pravatar.cc/50?img=11",
      rating: 5,
      variant: "Vermelho",
      comment: "Presente para minha mãe e ela adorou! A cor vermelha é linda e combinou perfeitamente com a cozinha dela. A qualidade do material é visível, muito superior às panelas comuns.",
      date: "3 de jan",
      likes: 178,
      helpfulCount: 62,
      isVerifiedPurchase: true,
      images: [],
      replies: [],
    },
    {
      id: "r7",
      userName: "Patrícia Mendes",
      avatar: "https://i.pravatar.cc/50?img=20",
      rating: 4,
      variant: "Creme",
      comment: "Ótimas panelas! O único motivo de não dar 5 estrelas é porque achei o cabo de uma frigideira um pouco solto, mas nada que afete o uso. No geral, muito satisfeita!",
      date: "1 de jan",
      likes: 67,
      helpfulCount: 23,
      isVerifiedPurchase: true,
      images: [],
      replies: [
        {
          id: "reply3",
          authorName: "VERDE LAR",
          authorAvatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
          isSeller: true,
          comment: "Obrigado pelo feedback! Entre em contato conosco para verificarmos o cabo da frigideira. Estamos aqui para ajudar!",
          date: "2 de jan",
        },
      ],
    },
    {
      id: "r8",
      userName: "Marcos Vieira",
      avatar: "https://i.pravatar.cc/50?img=14",
      rating: 5,
      variant: "Vermelho",
      comment: "Comprei para equipar minha casa nova e não me arrependo! O conjunto é completo, tem tudo que preciso. A qualidade supera muitas marcas famosas e o preço foi justo.",
      date: "28 de dez",
      likes: 234,
      helpfulCount: 91,
      isVerifiedPurchase: true,
      images: [],
      replies: [],
    },
  ],
};

export default avaliacoes;
