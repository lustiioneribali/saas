import { Product } from './types';

const produto: Product = {
  id: "luminaria-x",
  slug: "luminaria-rustica-em-x-estilo-industrial-127-220v-marrom",
  name: "Luminária Rústica Em X Estilo Industrial 127/220v Marrom",
  description: "Luminária rústica em X estilo industrial, de teto, feita em madeira maciça. 2 lâmpadas.",
  productDescription: {
    shortDescription: "Luminária rústica em X estilo industrial, de teto, feita em madeira maciça.",
    fullDescription: `Luminária rústica em X estilo industrial, de teto, feita em madeira maciça. Ideal para decorar e iluminar ambientes internos ou externos.

Acompanha kit completo para instalação.

✅ Madeira maciça
✅ 2 lâmpadas
✅ Kit completo de instalação
✅ Garantia de 1 ano`,
    specifications: [
      { label: "Material", value: "Madeira maciça" },
      { label: "Dimensões", value: "45 cm (L) x 40 cm (A) x 40 cm (P)" },
      { label: "Capacidade", value: "2 lâmpadas" },
      { label: "Garantia", value: "1 ano" },
    ],
    highlights: [
      { icon: "✖️", title: "Design em X", description: "Visual único e marcante" },
      { icon: "🪵", title: "Madeira Maciça", description: "Acabamento rústico premium" },
    ],
    descriptionImages: [],
    packageContents: ["1x Luminária", "1x Corrente 60 cm", "1x Canopla", "Fiação", "(não acompanha lâmpadas)"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541506978105_D_NQ_NP_2X_997690-MLB97112414641_112025-F.webp?v=1770762806",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541507010873_D_NQ_NP_2X_958489-MLB75621831944_042024-F.webp?v=1770762807",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541507043641_D_NQ_NP_2X_818994-MLB75621812500_042024-F.webp?v=1770762807",
  ],
  price: 286.15,
  originalPrice: 286.15,
  discount: "",
  installments: "3x sem juros",
  rating: 4.6,
  reviews: 0,
  sold: 0,
  freeShipping: true,
  shippingDate: "3 - 10 dias",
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
