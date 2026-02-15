// =====================================================
// TIPOS DE AVALIAÇÃO - NÃO MODIFICAR
// =====================================================

export interface ReviewImage {
  id: string;
  url: string;
  isVideo?: boolean;
}

export interface ReviewReply {
  id: string;
  authorName: string;
  authorAvatar: string;
  isSeller?: boolean;
  comment: string;
  date: string;
}

export interface Review {
  id: string;
  userName: string;
  avatar: string;
  rating: number;
  variant: string;
  comment: string;
  date: string;
  likes: number;
  images: ReviewImage[];
  replies: ReviewReply[];
  isVerifiedPurchase?: boolean;
  helpfulCount?: number;
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingBreakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  withImages: number;
  withVideos: number;
}

export interface ReviewPage {
  stats: ReviewStats;
  reviews: Review[];
  filterTags: ReviewFilterTag[];
}

export interface ReviewFilterTag {
  id: string;
  label: string;
  count: number;
}
