// =====================================================
// PRODUTO: Kit Panelas Premium 18 Peças
// ARQUIVO: kit-panelas-premium.ts
// SLUG: kit-panelas-premium-18-pecas
// =====================================================

import { Product } from './types';

const produto: Product = {
  id: "1",
  slug: "kit-panelas-premium-18-pecas",
  name: "Kit Conjunto de Panelas Premium 18 Peças Aço Inoxidável e Cerâmica Antiaderente",
  
  // Descrição simples (compatibilidade)
  description: `Cerâmica de Alta Qualidade - Revestimento antiaderente premium, suportando altas temperaturas, riscos e desgaste.`,
  
  // ===== DESCRIÇÃO DETALHADA =====
  productDescription: {
    // Texto curto para visão geral
    shortDescription: "Kit completo com 18 peças de alta qualidade em aço inoxidável e cerâmica antiaderente. Ideal para todas as receitas do dia a dia.",
    
    // Descrição completa
    fullDescription: `Kit de Panelas Cerâmicas Premium Creme – Alumínio Antiaderente com Temporizador de Temperatura
Descubra o equilíbrio ideal entre beleza, tecnologia e desempenho com o Kit de Panelas Cerâmicas Premium VERDE LAR.

Projetado para quem valoriza qualidade, praticidade e um toque de sofisticação, este conjunto traz o que há de mais moderno em utensílios de cozinha.

Compatível com fogões a gás, elétrico, vitrocerâmico e indução, suas panelas garantem aquecimento uniforme e cozimento perfeito para qualquer receita.

O revestimento cerâmico natural evita que os alimentos grudem, preservando o sabor e os nutrientes, enquanto o temporizador de temperatura integrado ajuda você a controlar o ponto ideal do preparo com precisão e facilidade.

Vantagens do Revestimento Cerâmico

Antiaderência Natural A cerâmica possui revestimento naturalmente antiaderente, permitindo cozinhar com menos óleo ou gordura.️ Resultado: refeições mais leves e saudáveis.

Distribuição Uniforme de CalorO calor se espalha de forma homogênea, evitando pontos de queima.️ Ideal para molhos, arroz e refogados.

Fácil de LimparSuperfície lisa e prática de higienizar — basta um pano úmido ou detergente neutro.️ Economize tempo no dia a dia.

Durabilidade e ResistênciaCorpo e fundo reforçados, suportando altas temperaturas, riscos e desgaste.️ Perfeita para uso diário e prolongado.

Saudável e SeguraLivre de PFOA e PTFE — não libera metais pesados nem substâncias tóxicas.️ Cozimento mais natural e livre de contaminantes.

Tecnologia com Temporizador de TemperaturaPainel de temperatura embutido nas tampas indica o ponto ideal de cozimento, evitando que o alimento queime ou cozinhe demais.️ Precisão, praticidade e resultado profissional em casa.

Design Moderno e SofisticadoAcabamento em cor creme elegante, alças com toque suave e tampas de vidro temperado.️ Beleza e funcionalidade que valorizam qualquer cozinha.

Design Moderno e SofisticadoAcabamento em cor creme elegante, alças com toque suave e tampas de vidro temperado.️ Beleza e funcionalidade que valorizam qualquer cozinha.

Conteúdo do Kit (18 Peças)
1 Panela com cabo e tampa de vidro com temporizador
1 Caçarola pequena com alças e tampa de vidro
1 Caçarola grande com alças e tampa de vidro
1 Frigideira com cabo e tampa de vidro
6 utensílios de cozinha em nylon
2 porta-panelas
Destaques
Revestimento cerâmico duplo e saudável
Alumínio de alta qualidade com distribuição uniforme de calor
Temporizador de temperatura embutido
Fácil limpeza e alta durabilidade
Design moderno e elegante
`,

    // Especificações técnicas
    specifications: [
      { label: "Material", value: "Aço Inoxidável + Cerâmica" },
      { label: "Quantidade de Peças", value: "18 peças" },
      { label: "Revestimento", value: "Cerâmica Antiaderente Tripla" },
      { label: "Compatibilidade", value: "Gás, Elétrico, Indução, Vitrocerâmico" },
      { label: "Cor", value: "Vermelho / Creme" },
      { label: "Garantia", value: "12 meses" },
      { label: "Origem", value: "Importado" },
      { label: "Peso Total", value: "8.5 kg" },
    ],
    
    // Destaques/benefícios
    highlights: [
      {
        icon: "🔥",
        title: "Resistente a Altas Temperaturas",
        description: "Suporta até 450°C sem danificar o revestimento"
      },
      {
        icon: "🌿",
        title: "Livre de Substâncias Tóxicas",
        description: "Sem PFOA, PTFE ou metais pesados"
      },
      {
        icon: "🧼",
        title: "Fácil Limpeza",
        description: "Basta passar um pano úmido para limpar"
      },
      {
        icon: "⏱️",
        title: "Indicador de Temperatura",
        description: "Tampa com painel que indica o ponto ideal de cozimento"
      },
      {
        icon: "💪",
        title: "Durabilidade Superior",
        description: "Garantia de 12 meses contra defeitos de fabricação"
      },
    ],
    
    // Imagens da descrição
    descriptionImages: [
      { id: "d1", url: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/desc1~tplv-vl4ouo7i6n-origin-image.image", alt: "Detalhe do revestimento cerâmico" },
      { id: "d2", url: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/desc2~tplv-vl4ouo7i6n-origin-image.image", alt: "Todas as peças do kit" },
      { id: "d3", url: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/desc3~tplv-vl4ouo7i6n-origin-image.image", alt: "Cabo ergonômico" },
    ],
    
    // Informações adicionais
    additionalInfo: `CUIDADOS E MANUTENÇÃO:
• Lavar antes do primeiro uso
• Usar utensílios de silicone ou madeira
• Não usar esponjas abrasivas
• Secar após lavar
• Guardar com proteção entre as peças`,

    // O que vem na caixa
    packageContents: [
      "1x Panela grande com tampa (26cm)",
      "1x Panela média com tampa (22cm)",
      "1x Panela pequena com tampa (18cm)",
      "1x Frigideira grande (28cm)",
      "1x Frigideira média (24cm)",
      "1x Frigideira pequena (20cm)",
      "1x Caçarola com tampa (24cm)",
      "1x Leiteira (14cm)",
      "4x Utensílios de cozinha",
      "1x Manual de instruções",
    ],
  },
  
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
  
  price: 147.90,
  originalPrice: 359.90,
  discount: "58% OFF",
  installments: "6x R$ 24,65 sem juros",
  
  rating: 4.7,
  reviews: 1100,
  sold: 6948,
  
  freeShipping: true,
  shippingDate: "22 de jan - 25 de jan",
  shippingCost: "R$ 00,00",
  
  checkoutUrl: "https://seguro.coziluxoficial.com/api/public/shopify?product=44762006093858&store=17503",
  
  isFlashSale: true,
  flashSaleProgress: 97,
  
  category: "utensilios-de-cozinha",
  
  variants: [
    { id: "v1", name: "Vermelho", image: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932561/2e1a32559f23431ca2f198b59f42a058-tplv-aphluv4xwc-resize-webp-200-200_r75efy.webp" },
    { id: "v2", name: "Creme", image: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1768932561/7e3f19a4837a4598b51430dbeaee99cb-tplv-aphluv4xwc-resize-webp-200-200_l6dw4v.webp" },
  ],
  
  creatorVideos: [
    { id: "cv1", thumbnail: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/video1~tplv-vl4ouo7i6n-origin-image.image", creatorName: "Pri Felipe", creatorAvatar: "https://i.pravatar.cc/50?img=1" },
    { id: "cv2", thumbnail: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/video2~tplv-vl4ouo7i6n-origin-image.image", creatorName: "Débora Dai...", creatorAvatar: "https://i.pravatar.cc/50?img=2" },
    { id: "cv3", thumbnail: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-vl4ouo7i6n-sg/video3~tplv-vl4ouo7i6n-origin-image.image", creatorName: "Jáh te Indi...", creatorAvatar: "https://i.pravatar.cc/50?img=3" },
  ],
  
  customerReviews: [
    { id: "r1", userName: "Maria", avatar: "https://i.pravatar.cc/50?img=5", rating: 5, variant: "Creme", comment: "Minha esposa amou as panelas...", images: [] },
    { id: "r2", userName: "João", avatar: "https://i.pravatar.cc/50?img=8", rating: 5, variant: "Vermelho", comment: "Tamanho: São grandes, excelentes...", images: [] },
  ],
  
  brand: { 
    name: "VERDE LAR", 
    logo: "https://res.cloudinary.com/dtmtpij0n/image/upload/v1771005834/logo_mry41q.svg", 
    totalSales: "20,6 mil" 
  },
};

export default produto;
