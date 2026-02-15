import { Product } from './types';

const produto: Product = {
  id: "lustre-rust-ind-mad",
  slug: "lustre-rustico-estilo-industrial-de-madeira-marrom",
  name: "Lustre Rústico Estilo Industrial De Madeira Marrom",
  description: "Lustre rústico em madeira maciça e aço carbono. 3 lâmpadas, altura ajustável até 70 cm.",
  productDescription: {
    shortDescription: "Lustre rústico estilo industrial, produzido em madeira maciça e aço carbono com pintura eletrostática.",
    fullDescription: `Lustre rústico estilo industrial, produzido em madeira maciça e aço carbono com pintura eletrostática. Une o rústico ao sofisticado, com excelente acabamento.

Possui altura ajustável de até 70 cm e acompanha kit completo para instalação.

✅ Madeira maciça + aço carbono
✅ 3 lâmpadas
✅ Altura ajustável até 70 cm
✅ Garantia de 12 meses`,
    specifications: [
      { label: "Materiais", value: "Madeira maciça e aço carbono" },
      { label: "Altura", value: "70 cm (ajustável)" },
      { label: "Dimensões", value: "100 cm (L) x 25 cm (P) x 70 cm (A)" },
      { label: "Capacidade", value: "3 lâmpadas" },
      { label: "Garantia", value: "12 meses" },
    ],
    highlights: [
      { icon: "🪵", title: "Madeira Maciça", description: "Acabamento premium" },
      { icon: "💡", title: "3 Lâmpadas", description: "Iluminação completa" },
    ],
    descriptionImages: [],
    packageContents: ["1x Lustre", "2x Canoplas", "2x Correntes", "2x Suportes metálicos", "(não acompanha lâmpadas)"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541507141945_D_NQ_NP_2X_820194-MLB96663116631_102025-F.webp?v=1770762811",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541507174713_D_NQ_NP_2X_876436-MLB96663267193_102025-F.webp?v=1770762811",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541507207481_D_NQ_NP_2X_845587-MLB80902633278_122024-F.webp?v=1770762811",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541507240249_D_NQ_NP_2X_986838-MLB73476583168_122023-F.webp?v=1770762811",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541507273017_D_NQ_NP_2X_789575-MLB96214924192_102025-F.webp?v=1770762811",
  ],
  price: 116.00,
  originalPrice: 264.00,
  discount: "56% OFF",
  installments: "3x sem juros",
  rating: 4.6,
  reviews: 0,
  sold: 0,
  freeShipping: true,
  shippingDate: "3 - 10 dias",
  shippingCost: "R$ 0,00",
  checkoutUrl: "#",
  isFlashSale: true,
  flashSaleProgress: 45,
  category: "Casa-e-cozinha",
  variants: [],
  creatorVideos: [],
  customerReviews: [],
  brand: { name: "VERDE LAR", logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", totalSales: "20,6 mil" },
};

export default produto;
