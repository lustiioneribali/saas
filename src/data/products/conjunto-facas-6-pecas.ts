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
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768931436/ba058b1cdeab4ea0ae412b49cb84b3be_tplv-o3syd03w52-resize-webp_800_800_be9bji.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768931435/4c3e64750326413da3e8130d065fdaa7_tplv-o3syd03w52-resize-webp_800_800_asd97c.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768931435/7226752b6bab4df39bf8100478d38ec0_tplv-o3syd03w52-resize-webp_800_800_oh82zd.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768931435/4_jsln8b.webp",
    "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768931434/9cf2b0a8855d4595b2a4246b92e5b298_tplv-o3syd03w52-resize-webp_800_800_zhplcn.webp",
  ],
  
  // ===== PREÇOS =====
  price: 47.90,
  originalPrice: 119.90,
  discount: "60% OFF",
  installments: "6x R$ 7,98 sem juros",
  
  // ===== AVALIAÇÕES =====
  rating: 4.7,
  reviews: 7804,
  sold: 35700,
  
  // ===== FRETE =====
  freeShipping: true,
  shippingDate: "2 - 8 dias",
  shippingCost: "Grátis",
  
  // ===== CHECKOUT EXTERNO =====
  checkoutUrl: "https://seguro.tiktokbrasilshop.com/api/public/shopify?product=2218499587472&store=22184",
  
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
