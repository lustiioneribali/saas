import { Product } from './types';

const produto: Product = {
  id: "cadeira-luna",
  slug: "cadeira-luna-area-externa-corda-nautica-preto",
  name: "Cadeira Luna Área Externa Corda Náutica Preto",
  description: "Cadeira Luna em corda náutica com estrutura em aço e pintura eletrostática. Empilhável, ideal para áreas externas.",
  productDescription: {
    shortDescription: "A Cadeira Luna combina estilo industrial e funcionalidade, sendo ideal para áreas externas e mesas de jantar.",
    fullDescription: `A Cadeira Luna combina estilo industrial e funcionalidade, sendo ideal para áreas externas e também para compor mesas de jantar.

Produzida em corda náutica com estrutura em aço e pintura eletrostática, oferece resistência, durabilidade e fácil manutenção. Seu design empilhável proporciona praticidade no armazenamento.

✅ Corda náutica premium
✅ Estrutura em aço com pintura eletrostática
✅ Empilhável
✅ Suporta até 200 kg
✅ Garantia de 12 meses`,
    specifications: [
      { label: "Modelo", value: "Luna" },
      { label: "Estrutura", value: "Aço com pintura eletrostática e corda náutica" },
      { label: "Altura total", value: "91 cm" },
      { label: "Largura x Profundidade", value: "55 cm x 48 cm" },
      { label: "Peso", value: "7 kg" },
      { label: "Peso máximo suportado", value: "200 kg" },
      { label: "Empilhável", value: "Sim" },
      { label: "Garantia", value: "12 meses" },
    ],
    highlights: [
      { icon: "🪑", title: "Empilhável", description: "Praticidade no armazenamento" },
      { icon: "💪", title: "200 kg", description: "Peso máximo suportado" },
      { icon: "🌧️", title: "Área Externa", description: "Resistente a intempéries" },
    ],
    descriptionImages: [],
    packageContents: ["1x Cadeira Luna"],
  },
  images: [
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505601849_D_NQ_NP_2X_784522-MLB91898969570_092025-F.webp?v=1770762779",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505634617_D_NQ_NP_2X_779402-MLB91898830146_092025-F.webp?v=1770762779",
    "https://cdn.shopify.com/s/files/1/0795/7764/5279/files/44541505667385_D_NQ_NP_2X_813528-MLB91898780622_092025-F.webp?v=1770762779",
  ],
  price: 560.00,
  originalPrice: 560.00,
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
