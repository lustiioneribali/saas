import { Product } from './types';

const produto: Product = {
  id: "lustre-rust-ind-marrom",
  slug: "lustre-rustico-estilo-industrial-de-madeira-127-220v-marrom",
  name: "Lustre Rústico Estilo Industrial De Madeira 127/220v Marrom",
  description: "Lustre rústico estilo industrial em madeira maciça e aço carbono. 3 lâmpadas, temperatura de cor 3.000K.",
  productDescription: {
    shortDescription: "Lustre rústico estilo industrial, produzido em madeira maciça e aço carbono com pintura eletrostática.",
    fullDescription: `Lustre rústico estilo industrial, produzido em madeira maciça e aço carbono com pintura eletrostática. Possui excelente acabamento, unindo o rústico ao sofisticado.

Indicado para iluminar e decorar ambientes internos e áreas externas cobertas.

✅ Madeira maciça + aço carbono
✅ 3 lâmpadas
✅ Temperatura de cor: 3.000K
✅ Garantia de 6 meses`,
    specifications: [
      { label: "Materiais", value: "Madeira maciça e aço carbono" },
      { label: "Dimensões", value: "100 cm (L) x 25 cm (P) x 70 cm (A)" },
      { label: "Capacidade", value: "3 lâmpadas" },
      { label: "Temperatura de cor", value: "3.000 K" },
      { label: "Cor da luz", value: "Branco" },
      { label: "Garantia", value: "6 meses" },
    ],
    highlights: [
      { icon: "🪵", title: "Madeira Maciça", description: "Acabamento rústico sofisticado" },
      { icon: "💡", title: "3 Lâmpadas", description: "Iluminação ampla" },
    ],
    descriptionImages: [],
    packageContents: ["1x Luminária (não acompanha lâmpadas)"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505732921_D_NQ_NP_2X_729426-MLB96572644002_112025-F.webp?v=1770762782",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505765689_D_NQ_NP_2X_991433-MLB73172015808_122023-F.webp?v=1770762782",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505798457_D_NQ_NP_2X_773741-MLB80902860614_122024-F.webp?v=1770762782",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505831225_D_NQ_NP_2X_764528-MLB73256856999_122023-F.webp?v=1770762782",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505863993_D_NQ_NP_2X_771663-MLB73171672166_122023-F.webp?v=1770762782",
  ],
  price: 99.00,
  originalPrice: 244.00,
  discount: "59% OFF",
  installments: "3x sem juros",
  rating: 4.6,
  reviews: 0,
  sold: 0,
  freeShipping: true,
  shippingDate: "3 - 10 dias",
  shippingCost: "R$ 0,00",
  checkoutUrl: "#",
  isFlashSale: true,
  flashSaleProgress: 80,
  category: "Casa-e-cozinha",
  variants: [],
  creatorVideos: [],
  customerReviews: [],
  brand: { name: "VERDE LAR", logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", totalSales: "20,6 mil" },
};

export default produto;
