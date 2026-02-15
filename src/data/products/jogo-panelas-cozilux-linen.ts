import { Product } from './types';

const produto: Product = {
  // ===== IDENTIFICAÇÃO =====
  id: "jogo-panelas-cozilux-linen",
  slug: "jogo-panelas-cozilux-linen-ceramic",
  
  // ===== INFORMAÇÕES BÁSICAS =====
  name: "Jogo de Panelas Cozilux Linen Ceramic - Revestimento Cerâmico Antiaderente 8 Peças",
  description: "O Jogo Cozilux Linen Ceramic combina alta performance e design elegante. Com revestimento cerâmico avançado e alças Soft-Touch, é ideal para quem busca praticidade e saúde.",
  
  // ===== DESCRIÇÃO DETALHADA =====
  productDescription: {
    shortDescription: "O Jogo Cozilux Linen Ceramic combina alta performance e design elegante. Com revestimento cerâmico avançado e alças Soft-Touch, é ideal para quem busca praticidade e saúde.",
    
    fullDescription: `🍳 JOGO DE PANELAS COZILUX LINEN CERAMIC - 8 PEÇAS

O conjunto perfeito para transformar sua cozinha em um espaço de alta gastronomia com elegância e praticidade.

✅ Revestimento Cerâmico Premium
• Tecnologia Easy Clean-Chef Pro: Antiaderente de última geração
• 100% livre de PFOA, PFOS e PTFE - Seguro para sua saúde
• Certificação Inmetro: Selo A de Aderência e segurança atóxica

✅ Alumínio Forjado de Alta Densidade
• Distribuição uniforme de calor em toda a superfície
• Fundo reforçado de 4mm para máxima durabilidade
• Compatível com TODOS os fogões: indução, gás, elétrico e vitrocerâmico

✅ Design Inteligente e Ergonômico
• Alças em baquelite Soft-Touch: Não esquentam e garantem pegada segura
• Tampas em vidro temperado: Acompanhamento visual do cozimento
• Acabamento premium que não descasca nem risca facilmente

🎨 CORES DISPONÍVEIS:

LINEN CERAMIC CINZA
A elegância neutra e atemporal para sua cozinha. Um tom versátil, moderno e discreto — perfeito para quem ama cozinhar com estilo e personalidade.

LINEN CERAMIC CREME
Ilumina o ambiente com suavidade. Um toque clássico, delicado e acolhedor que transforma a rotina em um momento de bem-estar e beleza.`,

    specifications: [
      { label: "Material", value: "Alumínio Forjado de Alta Densidade" },
      { label: "Revestimento", value: "Cerâmico Antiaderente Premium" },
      { label: "Fundo", value: "4mm (panelas) / 2,5mm (leiteira)" },
      { label: "Compatibilidade", value: "Indução, Gás, Elétrico e Vitrocerâmico" },
      { label: "Certificação", value: "Inmetro - Selo A de Aderência" },
      { label: "Livre de", value: "PFOA, PFOS e PTFE" },
      { label: "Alças", value: "Baquelite Soft-Touch" },
      { label: "Tampas", value: "Vidro Temperado" },
      { label: "Garantia", value: "12 meses contra defeitos de fabricação" },
    ],
    
    highlights: [
      {
        icon: "🛡️",
        title: "100% Livre de Toxinas",
        description: "Sem PFOA, PFOS e PTFE - Seguro para toda família"
      },
      {
        icon: "🔥",
        title: "Compatível com Indução",
        description: "Funciona em todos os tipos de fogão"
      },
      {
        icon: "✨",
        title: "Easy Clean-Chef Pro",
        description: "Tecnologia antiaderente de fácil limpeza"
      },
      {
        icon: "🏆",
        title: "Certificação Inmetro",
        description: "Selo A de aderência e segurança atóxica"
      },
    ],
    
    descriptionImages: [
      { id: "d1", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932068/MG_8672_copiar_ljsyt1.webp", alt: "Detalhe do revestimento cerâmico" },
      { id: "d2", url: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932070/Panela-Conza---Primeira-Foto_tjbljb.webp", alt: "Todas as peças do jogo" },
    ],
    
    additionalInfo: `CUIDADOS E MANUTENÇÃO:
• Lave antes do primeiro uso com água morna e detergente neutro
• Use utensílios de silicone, madeira ou nylon para preservar o revestimento
• Evite choques térmicos (não coloque água fria em panela quente)
• Não utilize palha de aço ou produtos abrasivos
• Pode ir à lava-louças, mas recomendamos lavagem manual para maior durabilidade

GARANTIA:
• 12 meses contra defeitos de fabricação
• Guarde a nota fiscal para acionar a garantia`,

    packageContents: [
      "2x Caçarolas com Tampa - 3,8L e 3L (fundo 4mm)",
      "2x Panelas com Tampa - 2L e 1,5L (fundo 4mm)",
      "2x Frigideiras - 24cm e 20cm (fundo 4mm)",
      "1x Grill - 28,5cm (fundo 4mm)",
      "1x Leiteira - 1,8L (fundo 2,5mm)",
      "Manual de instruções e cuidados",
    ],
  },
  
  // ===== IMAGENS =====
  images: [
'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932065/MG_8730_j5ctnb.webp',
'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932065/MG_8732_gadw2v.webp',
'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932067/Post_-_Cozilux-32_rqqosl.webp',
'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932066/Post_-_Cozilux-34_qjf4mo.webp',
'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932066/Post_-_Cozilux-33_uu5rzg.webp',
'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932066/Post_-_Cozilux-35_m7krtj.webp',
'https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932066/Post_-_Cozilux-36_ccruar.webp',
  ],
  
  // ===== PREÇOS =====
  price: 97.90,
  originalPrice: 269.90,
  discount: "64% OFF",
  installments: "6x de R$ 16,31 sem juros",
  
  // ===== AVALIAÇÕES =====
  rating: 4.8,
  reviews: 3256,
  sold: 8420,
  
  // ===== FRETE =====
  freeShipping: true,
  shippingDate: "7 - 15 dias",
  shippingCost: "Grátis",
  
  // ===== CHECKOUT EXTERNO =====
  checkoutUrl: "https://seguro.tiktokbrasilshop.com/api/public/shopify?product=2218474814662&store=22184",
  
  // ===== FLASH SALE =====
  isFlashSale: false,
  flashSaleProgress: 0,
  
  // ===== CATEGORIA =====
  category: "cozinha",
  
  // ===== VARIANTES =====
  variants: [
    {
      id: "cinza",
      name: "Linen Ceramic - Cinza",
      image: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932070/Panela-Conza---Primeira-Foto_tjbljb.webp",
    },
    {
      id: "creme",
      name: "Linen Ceramic - Creme",
      image: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932068/MG_8672_copiar_ljsyt1.webp",
    },
  ],
  
  // ===== VÍDEOS DE CRIADORES =====
  creatorVideos: [],
  
  // ===== AVALIAÇÕES (legado) =====
  customerReviews: [],
  
  // ===== MARCA =====
  brand: { 
    name: "VERDE LAR", 
    logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", 
    totalSales: "15.2mil" 
  },
};

export default produto;
