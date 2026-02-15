import { Product } from './types';

const produto: Product = {
  id: "lustre-rust-peroba",
  slug: "lustre-rustico-peroba-rosa-madeira-demolicao-127-220v-marrom",
  name: "Lustre Rústico Peroba Rosa Madeira Demolição 127/220v Marrom",
  description: "Lustre rústico em Peroba Rosa de demolição com lâmpada LED tubular inclusa. 14W, 4.000K.",
  productDescription: {
    shortDescription: "Lustre rústico em Peroba Rosa (madeira de demolição), ideal para um visual natural e acolhedor.",
    fullDescription: `Lustre rústico em Peroba Rosa (madeira de demolição), ideal para quem busca um visual natural e acolhedor. O design valoriza o teto como ponto focal do ambiente.

Acompanha lâmpada tubular de LED, oferecendo praticidade e iluminação eficiente.

✅ Peroba Rosa de demolição
✅ Lâmpada LED tubular inclusa (14W)
✅ Temperatura de cor: 4.000K
✅ Altura ajustável até 80 cm
✅ Garantia de 12 meses`,
    specifications: [
      { label: "Materiais", value: "Madeira de demolição (Peroba Rosa)" },
      { label: "Potência", value: "14 W" },
      { label: "Temperatura de cor", value: "4.000 K" },
      { label: "Cor da luz", value: "Branco Quente" },
      { label: "Dimensões", value: "100 cm (L) x 10 cm (P)" },
      { label: "Altura", value: "Ajustável até 80 cm" },
      { label: "Inclui lâmpadas", value: "Sim (LED tubular)" },
      { label: "Garantia", value: "12 meses" },
    ],
    highlights: [
      { icon: "🪵", title: "Peroba Rosa", description: "Madeira de demolição legítima" },
      { icon: "💡", title: "LED Incluso", description: "Lâmpada tubular de 14W" },
    ],
    descriptionImages: [],
    packageContents: ["1x Lustre rústico", "1x Lâmpada tubular LED"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505962297_D_NQ_NP_2X_964367-MLB106505168875_022026-F.webp?v=1770762787",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505995065_D_NQ_NP_2X_788525-MLB105894620744_022026-F.webp?v=1770762787",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541506027833_D_NQ_NP_2X_982881-MLB105892912330_022026-F.webp?v=1770762787",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541506060601_D_NQ_NP_2X_684322-MLB105892751372_022026-F.webp?v=1770762787",
  ],
  price: 121.00,
  originalPrice: 304.00,
  discount: "60% OFF",
  installments: "3x sem juros",
  rating: 4.7,
  reviews: 0,
  sold: 0,
  freeShipping: true,
  shippingDate: "3 - 10 dias",
  shippingCost: "R$ 0,00",
  checkoutUrl: "#",
  isFlashSale: true,
  flashSaleProgress: 55,
  category: "Casa-e-cozinha",
  variants: [],
  creatorVideos: [],
  customerReviews: [],
  brand: { name: "VERDE LAR", logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", totalSales: "20,6 mil" },
};

export default produto;
