import { ReviewPage } from './types';

const jogoPanelasBrinoxReviews: ReviewPage = {
  stats: {
    averageRating: 4.8,
    totalReviews: 1847,
    ratingBreakdown: {
      5: 1420,
      4: 312,
      3: 78,
      2: 25,
      1: 12,
    },
    withImages: 423,
    withVideos: 87,
  },

  filterTags: [
    { id: 'all', label: 'Todas', count: 1847 },
    { id: 'images', label: 'Com Fotos', count: 423 },
    { id: '5stars', label: '5 Estrelas', count: 1420 },
    { id: '4stars', label: '4 Estrelas', count: 312 },
    { id: '3stars', label: '3 Estrelas', count: 78 },
    { id: '2stars', label: '2 Estrelas', count: 25 },
    { id: '1stars', label: '1 Estrela', count: 12 },
  ],

  reviews: [
    {
      id: 'rev-brinox-001',
      userName: 'Patricia Oliveira',
      avatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768935943/436300544_10161729113887387_1296893243043830415_n_ngtlkw.jpg',
      rating: 5,
      variant: 'Preto',
      date: '2025-01-15',
      comment: 'Simplesmente perfeito! As panelas são lindas, o preto fosco é muito elegante. O revestimento cerâmico é excelente, nada gruda. Uso há 3 semanas e estou apaixonada. Os cabos soft touch realmente não esquentam, muito prático.',
      likes: 234,
      images: [
        { id: 'img1', url: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768935868/693ca927e109c4f6b3f75c06_hdvxcd.jpg' },
        { id: 'img2', url: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768935865/6938cd22341f7573789b27c1_jeakwo.jpg' }
      ],
      isVerifiedPurchase: true,
      helpfulCount: 234,
      replies: [
        {
          id: 'reply1',
          authorName: 'VERDE LAR',
          authorAvatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg',
          isSeller: true,
          comment: 'Olá Patricia! Ficamos muito felizes que você está adorando o jogo Carbon Ceramic Life! Obrigado pela preferência e pelo carinho. 🍳❤️',
          date: '2025-01-16'
        }
      ]
    },
    {
      id: 'rev-brinox-002',
      userName: 'Roberto Mendes',
      avatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768935993/451321684_2894964750660314_7093748932801751097_n_lyuamu.jpg',
      rating: 5,
      variant: 'Preto',
      date: '2025-01-12',
      comment: 'Comprei para minha esposa de presente e ela amou! Qualidade Brinox de verdade, dá pra perceber a diferença logo no primeiro uso. O fundo de indução funciona perfeitamente no nosso cooktop. A tampa com saída de vapor é genial.',
      likes: 189,
      images: [
        { id: 'img3', url: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768935864/69394bc7ad70babea9d43b78_vzhucp.jpg' }
      ],
      isVerifiedPurchase: true,
      helpfulCount: 189,
      replies: []
    },
    {
      id: 'rev-brinox-003',
      userName: 'Fernanda Costa',
      avatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936024/211968201_348937609977668_8994436853018129573_n_jwwfgm.jpg',
      rating: 5,
      variant: 'Preto',
      date: '2025-01-10',
      comment: 'Melhor investimento que fiz pra minha cozinha! As panelas são leves, fáceis de manusear e limpam super fácil. O design preto combinou perfeitamente com minha cozinha moderna. Recomendo muito!',
      likes: 156,
      images: [],
      isVerifiedPurchase: true,
      helpfulCount: 156,
      replies: []
    },
    {
      id: 'rev-brinox-004',
      userName: 'Edilsa Vieira',
      avatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936079/89334957_480520929494052_1140625515749572608_n_kiuyn0.jpg',
      rating: 4,
      variant: 'Preto',
      date: '2025-01-08',
      comment: 'Muito bom o jogo de panelas! Só tirei uma estrela porque achei que poderia vir com uma tampa para a frigideira também. Mas de resto, qualidade impecável. O revestimento cerâmico é muito superior ao teflon tradicional.',
      likes: 98,
      images: [],
      isVerifiedPurchase: true,
      helpfulCount: 98,
      replies: [
        {
          id: 'reply2',
          authorName: 'VERDE LAR',
          authorAvatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg',
          isSeller: true,
          comment: 'Olá Marcelo! Agradecemos o feedback. A frigideira é projetada para uso aberto, mas entendemos sua sugestão. Oferecemos tampas avulsas compatíveis em nossa loja. Obrigado!',
          date: '2025-01-09'
        }
      ]
    },
    {
      id: 'rev-brinox-005',
      userName: 'Vilma Ribeiro',
      avatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936108/485750587_3916380081963508_75329780523191060_n_dh5tds.jpg',
      rating: 5,
      variant: 'Preto',
      date: '2025-01-05',
      comment: 'Cheguei em perfeito estado, muito bem embalado. As panelas são lindas e a qualidade é notável. Já fiz arroz, feijão e carne e nada grudou. Limpeza super fácil, só água e esponja macia. Adorei!',
      likes: 145,
      images: [],
      isVerifiedPurchase: true,
      helpfulCount: 145,
      replies: []
    },
    {
      id: 'rev-brinox-006',
      userName: 'Anderson Silva',
      avatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936126/479146048_122176274786279128_8336790962929756937_n_flttlz.jpg',
      rating: 5,
      variant: 'Preto',
      date: '2025-01-03',
      comment: 'Produto excelente! Uso no meu fogão a gás e funciona perfeitamente. O aquecimento é bem uniforme, sem pontos quentes. As alças realmente não esquentam, ótimo pra quem cozinha bastante.',
      likes: 112,
      images: [],
      isVerifiedPurchase: true,
      helpfulCount: 112,
      replies: []
    },
    {
      id: 'rev-brinox-007',
      userName: 'Rita Machado',
      avatar: 'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768936159/341512965_556671783178408_4262265195366245112_n_jqhs58.jpg',
      rating: 4,
      variant: 'Preto',
      date: '2024-12-28',
      comment: 'Gostei bastante! As panelas são bonitas e funcionais. Único ponto é que são um pouco pesadas quando cheias, mas nada que atrapalhe. A qualidade compensa. O visual preto é lindo na cozinha.',
      likes: 87,
      images: [],
      isVerifiedPurchase: true,
      helpfulCount: 87,
      replies: []
    },
  ],
};

export default jogoPanelasBrinoxReviews;
