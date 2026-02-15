import { Product } from './types';

const produto: Product = {
  id: "lareira-marrom",
  slug: "lareira-ecologica-com-pedras-brancas-verde-lar-1-l-marrom",
  name: "Lareira Ecológica Com Pedras Brancas - Verde Lar 1 L Marrom",
  description: "Lareira Rústica ecológica em madeira, sem necessidade de chaminé e sem fumaça. Acompanha pedras brancas e acessórios completos.",
  productDescription: {
    shortDescription: "Lareira Rústica ecológica, produzida em madeira com design moderno e funcional. Ideal para aquecer e decorar ambientes com praticidade.",
    fullDescription: `Lareira Rústica ecológica, produzida em madeira com design moderno e funcional. Ideal para quem deseja aquecer e decorar ambientes com praticidade, sem necessidade de chaminé e sem produzir fumaça ou fuligem.

Acompanha pedras brancas e acessórios completos para uso.

✅ Sem necessidade de chaminé
✅ Sem fumaça ou fuligem
✅ Acompanha pedras brancas decorativas
✅ Queimador + abafador inclusos
✅ Capacidade de 1 litro`,
    specifications: [
      { label: "Marca", value: "Verde Lar" },
      { label: "Modelo", value: "Lareira Rústica" },
      { label: "Material", value: "Madeira rústica" },
      { label: "Cor", value: "Marrom" },
      { label: "Dimensões da lareira", value: "60 cm (C) x 30 cm (L) x 9 cm (A)" },
      { label: "Dimensões do queimador", value: "40 cm (C) x 5 cm (L) x 5 cm (A)" },
      { label: "Capacidade do tanque", value: "1 L" },
      { label: "Peso", value: "10 kg" },
      { label: "Garantia", value: "6 meses" },
    ],
    highlights: [
      { icon: "🔥", title: "Ecológica", description: "Sem fumaça, sem fuligem, sem chaminé" },
      { icon: "🪨", title: "Pedras Brancas Inclusas", description: "7 kg de pedras brancas decorativas" },
      { icon: "🏠", title: "Versátil", description: "Ideal para qualquer ambiente interno" },
    ],
    descriptionImages: [],
    packageContents: ["1x Lareira em madeira", "1x Queimador", "1x Abafador de chama", "7 kg de pedras brancas"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541503209785_D_NQ_NP_2X_853604-MLB83151765105_032025-F.webp?v=1770816737",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541503242553_D_NQ_NP_2X_728658-MLB83151716449_032025-F.webp?v=1770816737",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541503275321_D_NQ_NP_2X_886811-MLB82862901750_032025-F.webp?v=1770816737",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541503177017_D_NQ_NP_2X_806380-MLB83151716447_032025-F.webp?v=1770816737",
  ],
  price: 579.00,
  originalPrice: 579.00,
  discount: "",
  installments: "6x sem juros",
  rating: 4.7,
  reviews: 0,
  sold: 0,
  freeShipping: true,
  shippingDate: "5 - 12 dias",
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
