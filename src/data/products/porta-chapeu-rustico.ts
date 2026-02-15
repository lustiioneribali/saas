import { Product } from './types';

const produto: Product = {
  id: "pc-rustico-1",
  slug: "porta-chapeu-rustico-peroba-ferradura-madeira",
  name: "Porta Chapéu Rústico Peroba Ferradura Madeira",
  description: "Porta Chapéu Rústico em madeira maciça de Peroba Rosa com gancho em aço carbono. Ideal para organizar chapéus com segurança e estilo.",
  productDescription: {
    shortDescription: "Porta Chapéu Rústico Peroba Ferradura, produzido em madeira maciça de Peroba Rosa, combinando funcionalidade e estética rústica.",
    fullDescription: `Porta Chapéu Rústico Peroba Ferradura, produzido em madeira maciça de Peroba Rosa de demolição, combinando funcionalidade e estética rústica.

Ideal para organizar chapéus com segurança, agregando charme e personalidade ao ambiente. O gancho em aço carbono proporciona resistência e durabilidade para o uso diário.

✅ Madeira maciça de Peroba Rosa
✅ Gancho em aço carbono resistente
✅ Design rústico e funcional
✅ Ideal para uso residencial ou comercial
✅ Garantia de fábrica de 12 meses`,
    specifications: [
      { label: "Material da estrutura", value: "Madeira maciça (Peroba Rosa)" },
      { label: "Material do gancho", value: "Aço carbono" },
      { label: "Dimensões", value: "20 cm (altura) x 20 cm (comprimento)" },
      { label: "Indicação", value: "Uso residencial ou comercial" },
      { label: "Cor", value: "Madeira" },
      { label: "Garantia", value: "12 meses" },
    ],
    highlights: [
      { icon: "🪵", title: "Peroba Rosa Maciça", description: "Madeira nobre de alta durabilidade e beleza natural" },
      { icon: "🔩", title: "Gancho em Aço Carbono", description: "Resistência e durabilidade para uso diário" },
      { icon: "🏡", title: "Design Rústico", description: "Charme e personalidade para qualquer ambiente" },
    ],
    descriptionImages: [],
    additionalInfo: `CUIDADOS:
• Limpar com pano seco ou levemente úmido
• Não expor diretamente à chuva
• Evitar excesso de peso no gancho`,
    packageContents: ["1x Porta Chapéu Rústico Peroba Ferradura"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541502882105_D_NQ_NP_2X_682541-MLB84973919235_052025-F.webp?v=1770762729",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541502914873_D_NQ_NP_2X_979836-MLB84674859126_052025-F.webp?v=1770762729",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541502947641_D_NQ_NP_2X_714030-MLB84973691263_052025-F.webp?v=1770762729",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541502980409_D_NQ_NP_2X_938694-MLB84973691267_052025-F.webp?v=1770762729",
  ],
  price: 8630.00,
  originalPrice: 8630.00,
  discount: "",
  installments: "12x sem juros",
  rating: 4.8,
  reviews: 0,
  sold: 0,
  freeShipping: true,
  shippingDate: "5 - 15 dias",
  shippingCost: "R$ 0,00",
  checkoutUrl: "#",
  isFlashSale: false,
  category: "Casa-e-cozinha",
  variants: [],
  creatorVideos: [],
  customerReviews: [],
  brand: { name: "VERDE LAR", logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", totalSales: "20,6 mil" },
};

export default produto;
