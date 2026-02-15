import { Product } from './types';

const produto: Product = {
  id: "banqueta-z-1",
  slug: "banqueta-z-pintura-eletrostatica-preto",
  name: "Banqueta Z Pintura Eletrostática Preto",
  description: "Banqueta Z em aço carbono com assento em Peroba Rosa de demolição. Design industrial, ideal para balcões de 90 a 110 cm.",
  productDescription: {
    shortDescription: "A Banqueta Z Verde Lar combina a resistência do aço carbono com a elegância da madeira maciça de Peroba Rosa de demolição.",
    fullDescription: `A Banqueta Z Verde Lar combina a resistência do aço carbono com a elegância da madeira maciça de Peroba Rosa de demolição, 3 vezes envernizada.

Com design industrial e acabamento em pintura eletrostática, é ideal para balcões de 90 a 110 cm, oferecendo estabilidade, durabilidade e visual marcante.

✅ Aço carbono com pintura eletrostática
✅ Assento em Peroba Rosa 3x envernizada
✅ Suporta até 180 kg
✅ Não requer montagem
✅ Garantia de 6 meses`,
    specifications: [
      { label: "Marca", value: "Verde Lar" },
      { label: "Modelo", value: "Z" },
      { label: "Estrutura", value: "Aço carbono com pintura eletrostática" },
      { label: "Assento", value: "Madeira maciça de Peroba Rosa" },
      { label: "Dimensões", value: "33 cm (L) x 33 cm (P)" },
      { label: "Altura", value: "75 cm (assento) | 84 cm (encosto)" },
      { label: "Peso", value: "7 kg" },
      { label: "Peso máximo suportado", value: "180 kg" },
      { label: "Indicação", value: "Balcões de 90 a 110 cm" },
      { label: "Requer montagem", value: "Não" },
      { label: "Garantia", value: "6 meses" },
    ],
    highlights: [
      { icon: "🪵", title: "Peroba Rosa", description: "Madeira de demolição 3x envernizada" },
      { icon: "💪", title: "180 kg", description: "Peso máximo suportado" },
      { icon: "✨", title: "Pronta para Uso", description: "Não requer montagem" },
    ],
    descriptionImages: [],
    packageContents: ["1x Banqueta Z"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541504061753_D_NQ_NP_2X_647224-MLB93058632846_092025-F.webp?v=1770762748",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541504094521_D_NQ_NP_2X_912261-MLB80928433908_122024-F.webp?v=1770762748",
  ],
  price: 629.90,
  originalPrice: 629.90,
  discount: "",
  installments: "6x sem juros",
  rating: 4.8,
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
