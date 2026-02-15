import { ReviewPage } from './types';

const conjuntoFacasReviews: ReviewPage = {
  stats: {
    averageRating: 4.7,
    totalReviews: 7804,
    ratingBreakdown: {
      5: 5862,
      4: 1170,
      3: 468,
      2: 156,
      1: 148,
    },
    withImages: 892,
    withVideos: 67,
  },
  
  filterTags: [
    { id: 'all', label: 'Todas', count: 7804 },
    { id: 'images', label: 'Com fotos', count: 892 },
    { id: '5stars', label: '5 Estrelas', count: 5862 },
    { id: '4stars', label: '4 Estrelas', count: 1170 },
    { id: '3stars', label: '3 Estrelas', count: 468 },
    { id: '2stars', label: '2 Estrelas', count: 156 },
    { id: '1stars', label: '1 Estrela', count: 148 },
  ],
  
  reviews: [
    {
      id: "cf-review-1",
      userName: "Aldo Rodrigues",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934440/381020954_853241529570190_786284596436496420_n_b7ih6r.jpg",
      isVerifiedPurchase: true,
      rating: 5,
      variant: "Kit 6 Peças",
      comment: "Parabéns vendedor produto maravilhoso,gostei muito da minha compra, muito bem embalado, embalagem perfeita,as facas são lindas e boas de corte ,eu conheço uma boa ferramenta,podem comprar sem medo, parabéns entregador entrega com sucesso, parabéns equipe Tik tok shop por mais essa oportunidade",
      date: "2024-01-10",
      likes: 342,
      helpfulCount: 128,
      images: [
        {
          id: "cf-img-1",
          url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934303/a4c4fe9e2b14450c987004d33210f795_tplv-aphluv4xwc-crop-webp_300_300_fkecav.webp",
        }
      ],
      replies: [
        {
          id: "cf-reply-1",
          authorName: "VERDE LAR",
          authorAvatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
          isSeller: true,
          comment: "Olá Carlos! Ficamos muito felizes que você está aproveitando o kit! O cutelo realmente é um diferencial para quem gosta de churrasco. Obrigado pela confiança! 🔪",
          date: "2024-01-11",
        }
      ],
    },
    {
      id: "cf-review-2",
      userName: "Cícero Herminio",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934606/299510254_1405996529926239_3456178599223017542_n_uqhqit.jpg",
      isVerifiedPurchase: true,
      rating: 5,
      variant: "Kit 6 Peças",
      comment: "Bom Design Lindo Conjunto de faca maravilhoso. Material resistente, design moderno e encaixe perfeito na pegada da mão. Corte bem afiado. Me surpreendi bastante com a qualidade das facas. Vale super a pena e ainda vem com dois protetores de silicone pra colocar na ponta da faca pra quando for guardar.",
      date: "2024-01-08",
      likes: 218,
      helpfulCount: 89,
      images: [
        {
          id: "cf-img-2",
          url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934311/9dcb6d7a0f104b0f8f70554d7c23e063_tplv-aphluv4xwc-resize-jpeg_350_350_ggsz3k.jpg",
        }
      ],
      replies: [],
    },
    {
      id: "cf-review-3",
      userName: "Roberto Albano",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934707/616821533_2067017947391668_3698773739297423504_n_x31dx0.jpg",
      isVerifiedPurchase: true,
      rating: 4,
      variant: "Kit 6 Peças",
      comment: "Bom kit, as facas cortam bem e o acabamento é bonito. Tirei uma estrela porque esperava que os cabos fossem de madeira maciça, mas são de plástico com acabamento imitando madeira. Mesmo assim, cumpre bem o propósito.",
      date: "2024-01-05",
      likes: 156,
      helpfulCount: 67,
      images: [],
      replies: [
        {
          id: "cf-reply-2",
          authorName: "VERDE LAR",
          authorAvatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
          isSeller: true,
          comment: "Olá Roberto! Agradecemos o feedback honesto. Os cabos são realmente de material composto com acabamento em madeira, o que garante maior durabilidade e higiene. Ficamos felizes que as facas estão atendendo suas expectativas! 😊",
          date: "2024-01-06",
        }
      ],
    },
    {
      id: "cf-review-4",
      userName: "Sueli Pereira",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934704/468962952_122200448456196957_9124660232741711835_n_mtaq8t.jpg",
      isVerifiedPurchase: true,
      rating: 5,
      variant: "Kit 6 Peças",
      comment: "Comprei pra dar de presente pro meu marido que adora fazer churrasco e ele adorou! As facas são bem afiadas e o design é muito bonito. A embalagem veio bem protegida. Super indico!",
      date: "2024-01-03",
      likes: 287,
      helpfulCount: 102,
      images: [],
      replies: [],
    },
    {
      id: "cf-review-5",
      userName: "Lucas Soares",
      avatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768934705/105699895_3002603289855560_9194057185736561840_n_b7htaq.jpg",
      isVerifiedPurchase: true,
      rating: 5,
      variant: "Kit 6 Peças",
      comment: "Kit excelente! Uso profissionalmente e posso dizer que o custo-benefício é ótimo. O cutelo aguenta bem o tranco e a faca do chefe tem bom peso e equilíbrio. Recomendo para quem está começando ou quer um kit reserva.",
      date: "2023-12-28",
      likes: 421,
      helpfulCount: 156,
      images: [],
      replies: [],
    },
    {
      id: "cf-review-6",
      userName: "Ana Paula Santos",
      avatar: "https://i.pravatar.cc/100?img=28",
      isVerifiedPurchase: true,
      rating: 4,
      variant: "Kit 6 Peças",
      comment: "Gostei bastante do kit. As facas são bem afiadas e bonitas. Só achei que a tesoura poderia ser um pouco maior, mas no geral atendeu minhas expectativas. Entrega foi rápida!",
      date: "2023-12-25",
      likes: 134,
      helpfulCount: 45,
      images: [],
      replies: [],
    },
    {
      id: "cf-review-7",
      userName: "João Batista",
      avatar: "https://i.pravatar.cc/100?img=59",
      isVerifiedPurchase: true,
      rating: 5,
      variant: "Kit 6 Peças",
      comment: "Melhor compra que fiz esse ano! O conjunto é completo e de qualidade. Já usei em vários churrascos e as facas continuam afiadas. O descascador de cerâmica é muito bom também. Vale cada centavo!",
      date: "2023-12-20",
      likes: 267,
      helpfulCount: 98,
      images: [],
      replies: [
        {
          id: "cf-reply-3",
          authorName: "VERDE LAR",
          authorAvatar: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg",
          isSeller: true,
          comment: "Obrigado João! É muito bom saber que o kit está sendo útil nos seus churrascos! Continue aproveitando e conte sempre conosco! 🔥",
          date: "2023-12-21",
        }
      ],
    },
  ],
};

export default conjuntoFacasReviews;
