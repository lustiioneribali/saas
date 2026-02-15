// =====================================================
// TEMPLATE DE PRODUTO - COPIE ESTE ARQUIVO PARA CRIAR NOVOS
// =====================================================
// 
// INSTRUÇÕES:
// 1. Copie este arquivo e renomeie para: nome-do-produto.ts
// 2. Altere todos os campos abaixo
// 3. Importe o produto em src/data/products/index.ts
// 4. Adicione à lista allProducts e nas seções desejadas
//
// =====================================================

import { Product } from './types';

const produto: Product = {
  // ===== IDENTIFICAÇÃO =====
  id: "NOVO_ID",                    // ID único (não duplicar)
  slug: "slug-do-produto",          // URL: /produto/slug-do-produto
  
  // ===== INFORMAÇÕES BÁSICAS =====
  name: "Nome do Produto...",       // Nome exibido
  description: "Descrição curta para compatibilidade",
  
  // ===== DESCRIÇÃO DETALHADA (NOVO!) =====
  productDescription: {
    // Texto curto para visão geral
    shortDescription: "Descrição curta do produto que aparece no topo da aba descrição.",
    
    // Descrição completa
    fullDescription: `Descrição longa e detalhada do produto.

Use quebras de linha para organizar.

✅ Benefício 1
✅ Benefício 2
✅ Benefício 3

Adicione emojis e formatação para tornar mais atrativo.`,

    // Especificações técnicas
    specifications: [
      { label: "Material", value: "Valor" },
      { label: "Tamanho", value: "Valor" },
      { label: "Peso", value: "Valor" },
      { label: "Cor", value: "Valor" },
      { label: "Garantia", value: "Valor" },
    ],
    
    // Destaques/benefícios (ícone pode ser emoji ou URL)
    highlights: [
      {
        icon: "✨",
        title: "Título do Destaque",
        description: "Descrição breve do benefício"
      },
      // Adicione mais highlights...
    ],
    
    // Imagens da descrição
    descriptionImages: [
      // { id: "d1", url: "URL_IMAGEM", alt: "Descrição" },
    ],
    
    // Informações adicionais (cuidados, garantia, etc.)
    additionalInfo: `CUIDADOS:
• Instruções de uso
• Como limpar
• Armazenamento`,

    // O que vem na caixa
    packageContents: [
      "1x Produto principal",
      "1x Manual de instruções",
      // Adicione mais itens...
    ],
  },
  
  // ===== IMAGENS =====
  images: [
    "URL_DA_IMAGEM_1",
    "URL_DA_IMAGEM_2",
  ],
  
  // ===== PREÇOS =====
  price: 0.00,
  originalPrice: 0.00,
  discount: "0% OFF",
  installments: "6x sem juros",
  
  // ===== AVALIAÇÕES =====
  rating: 4.5,
  reviews: 0,
  sold: 0,
  
  // ===== FRETE =====
  freeShipping: false,
  shippingDate: "1 - 7 dias",
  shippingCost: "R$ 0,00",
  
  // ===== CHECKOUT EXTERNO =====
  checkoutUrl: "https://SEU_LINK_DE_CHECKOUT",
  
  // ===== FLASH SALE =====
  isFlashSale: false,
  flashSaleProgress: 0,
  
  // ===== CATEGORIA =====
  category: "categoria-slug",
  
  // ===== VARIANTES =====
  variants: [],
  
  // ===== VÍDEOS DE CRIADORES =====
  creatorVideos: [],
  
  // ===== AVALIAÇÕES (legado - use src/data/reviews/) =====
  customerReviews: [],
  
  // ===== MARCA =====
  brand: { 
    name: "NOME DA MARCA", 
    logo: "URL_LOGO", 
    totalSales: "0" 
  },
};

export default produto;
