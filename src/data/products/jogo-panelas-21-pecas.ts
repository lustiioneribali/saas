import { Product } from './types';

const produto: Product = {
  // ===== IDENTIFICAÇÃO =====
  id: "CONJUNTO_FACAS_6_PECAS",
  slug: "conjunto-facas-inox-6-pecas",
  
  // ===== INFORMAÇÕES BÁSICAS =====
  name: "Conjunto de Faca Inox 6 Peças Com Cabo Reforçado Aço Carbono Descascador Tesoura Cutelo Carne Legumes",
  description: "Faqueiro 6 Peças Antiaderente Com Descascador E Tesoura Para Churrasco Cozinha",
  
  // ===== DESCRIÇÃO DETALHADA =====
  productDescription: {
    shortDescription: "Faqueiro 6 Peças Antiaderente Com Descascador E Tesoura Para Churrasco Cozinha",
    
    fullDescription: `O kit faqueiro de cozinha é fabricado em aço inoxidável, sua lâmina possui ondulações que prolongam a durabilidade e resistência ao uso. O cabo madeira tem um toque Firme e encaixa perfeitamente a mão. Seu design arrojado da um toque de elegância, seja para sua cozinha ou para área de churrasco.

✅ Lâminas em Aço Inoxidável de alta qualidade
✅ Cabo em madeira reforçado para maior conforto
✅ Design elegante e funcional
✅ Ideal para cozinha e churrasco
✅ Kit completo com 6 peças essenciais`,

    specifications: [
      { label: "Material", value: "Aço + Plástico" },
      { label: "Indicação de uso", value: "Cozinha e Churrasco" },
      { label: "Quantidade de peças", value: "6 peças" },
      { label: "Tipo de lâmina", value: "Aço Inoxidável" },
      { label: "Tipo de cabo", value: "Madeira reforçada" },
    ],
    
    highlights: [
      {
        icon: "🔪",
        title: "Aço Inoxidável",
        description: "Lâminas duráveis e resistentes à corrosão"
      },
      {
        icon: "🍖",
        title: "Ideal para Churrasco",
        description: "Perfeito para cortar carnes e legumes"
      },
      {
        icon: "✋",
        title: "Cabo Ergonômico",
        description: "Encaixa perfeitamente na mão"
      },
      {
        icon: "✨",
        title: "Design Elegante",
        description: "Toque de sofisticação para sua cozinha"
      },
    ],
    
    descriptionImages: [],
    
    additionalInfo: `CUIDADOS:
• Lave as facas após o uso
• Seque bem antes de guardar
• Não coloque na lava-louças
• Mantenha as lâminas afiadas`,

    packageContents: [
      "1x Faca do Chefe 20cm",
      "1x Faca de Carne 20cm",
      "1x Faca Cutelo 20cm",
      "1x Faca de Descascar 9cm",
      "1x Descascador de Cerâmica 9cm",
      "1x Tesoura Multiuso",
    ],
  },
  
  // ===== IMAGENS =====
  images: [
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932359/418e49ede5be4e70a0dc45f448144b81_tplv-aphluv4xwc-resize-webp_800_800_yjvcxu.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932358/8222b042cebd40dfb5ac201480e1a4d3_tplv-aphluv4xwc-resize-webp_800_800_d9pwvj.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932357/6a6ebf32e1ae4d858b29b89e0e781680_tplv-aphluv4xwc-resize-webp_800_800_pswhzu.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932356/fa8f96ebea6f47ab9fdc3f709f5b5ba6_tplv-aphluv4xwc-resize-webp_800_800_lzy1x3.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932355/86bc57e67893409c95089791999fc430_tplv-aphluv4xwc-resize-webp_800_800_tde40k.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932354/c6d80adaa3e44184bf7c61aac493881b_tplv-aphluv4xwc-resize-webp_800_800_lxz57c.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932353/a41f88ed1f744ffcade945be33984e7d_tplv-aphluv4xwc-resize-webp_800_800_gki12d.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932356/d479d16dd11f4b0ba9675b79e60bd646_tplv-aphluv4xwc-resize-webp_800_800_hxzmau.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932352/d42b84f54f8f41da9c47e8a82444acfe_tplv-aphluv4xwc-resize-webp_800_800_e0urwc.webp",
  ],
  
  // ===== PREÇOS =====
  price: 89.90,
  originalPrice: 179.90,
  discount: "50% OFF",
  installments: "6x sem juros",
  
  // ===== AVALIAÇÕES =====
  rating: 4.7,
  reviews: 7804,
  sold: 35700,
  
  // ===== FRETE =====
  freeShipping: true,
  shippingDate: "2 - 8 dias",
  shippingCost: "Grátis",
  
  // ===== CHECKOUT EXTERNO =====
  checkoutUrl: "https://SEU_LINK_DE_CHECKOUT",
  
  // ===== FLASH SALE =====
  isFlashSale: false,
  flashSaleProgress: 0,
  
  // ===== CATEGORIA =====
  category: "utensilios-de-cozinha",
  
  // ===== VARIANTES =====
  variants: [],
  
  // ===== VÍDEOS DE CRIADORES =====
  creatorVideos: [],
  
  // ===== AVALIAÇÕES (legado) =====
  customerReviews: [],
  
  // ===== MARCA =====
  brand: { 
    name: "VERDE LAR", 
    logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", 
    totalSales: "20,6 mil" 
  },
};

export default produto;
