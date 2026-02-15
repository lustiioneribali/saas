import { useState } from "react";
import { Star, ThumbsUp, ChevronDown, ChevronRight, Play, Image as ImageIcon, Check, Camera } from "lucide-react";
import { Review, ReviewStats, ReviewFilterTag } from "@/data/reviews";
import { cn } from "@/lib/utils";

interface ProductReviewsProps {
  productSlug: string;
  stats: ReviewStats;
  reviews: Review[];
  filterTags: ReviewFilterTag[];
  storeName: string;
  storeLogo: string;
  variant?: "full" | "preview";
  onViewAll?: () => void;
}

export const ProductReviews = ({
  productSlug,
  stats,
  reviews,
  filterTags,
  storeName,
  storeLogo,
  variant = "preview",
  onViewAll,
}: ProductReviewsProps) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [likedReviews, setLikedReviews] = useState<Set<string>>(new Set());
  const [helpfulReviews, setHelpfulReviews] = useState<Set<string>>(new Set());

  const formatCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)} mil`;
    }
    return count.toString();
  };

  const filteredReviews = reviews.filter((review) => {
    switch (activeFilter) {
      case "images":
        return review.images.length > 0;
      case "5stars":
        return review.rating === 5;
      case "4stars":
        return review.rating === 4;
      case "3stars":
        return review.rating === 3;
      default:
        return true;
    }
  });

  const displayReviews = variant === "preview" 
    ? filteredReviews.slice(0, 2) 
    : showAllReviews 
      ? filteredReviews 
      : filteredReviews.slice(0, 5);

  const toggleExpandReview = (reviewId: string) => {
    const newExpanded = new Set(expandedReviews);
    if (newExpanded.has(reviewId)) {
      newExpanded.delete(reviewId);
    } else {
      newExpanded.add(reviewId);
    }
    setExpandedReviews(newExpanded);
  };

  const ratingPercentage = (count: number) => {
    if (stats.totalReviews === 0) return 0;
    return (count / stats.totalReviews) * 100;
  };

  if (stats.totalReviews === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <p>Este produto ainda não possui avaliações.</p>
      </div>
    );
  }

  return (
    <div className="bg-background">
      {/* Image Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img 
            src={selectedImage} 
            alt="" 
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}

      {/* Rating Summary - Full Version */}
      {variant === "full" && (
        <div className="p-4 border-b border-border">
          <div className="flex items-start gap-6">
            {/* Rating Score */}
            <div className="text-center">
              <div className="text-4xl font-bold text-foreground">{stats.averageRating}</div>
              <div className="flex items-center justify-center gap-0.5 my-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-3 h-3",
                      i < Math.floor(stats.averageRating)
                        ? "fill-tiktok-yellow text-tiktok-yellow"
                        : "text-border"
                    )}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">{formatCount(stats.totalReviews)} avaliações</p>
            </div>

            {/* Rating Breakdown */}
            <div className="flex-1 space-y-1">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-3">{rating}</span>
                  <Star className="w-3 h-3 fill-tiktok-yellow text-tiktok-yellow" />
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-tiktok-yellow rounded-full"
                      style={{ width: `${ratingPercentage(stats.ratingBreakdown[rating as keyof typeof stats.ratingBreakdown])}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-8">
                    {stats.ratingBreakdown[rating as keyof typeof stats.ratingBreakdown]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Camera className="w-4 h-4" />
              <span>{stats.withImages} com imagens</span>
            </div>
            <div className="flex items-center gap-1">
              <Play className="w-4 h-4" />
              <span>{stats.withVideos} com vídeos</span>
            </div>
          </div>
        </div>
      )}

      {/* Preview Header */}
      {variant === "preview" && (
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-tiktok-yellow text-tiktok-yellow" />
              <span className="font-medium">{stats.averageRating}</span>
              <span className="text-muted-foreground">
                Avaliações dos clientes ({formatCount(stats.totalReviews)})
              </span>
            </div>
            <button 
              onClick={onViewAll}
              className="text-primary text-sm"
            >
              Ver mais
            </button>
          </div>
        </div>
      )}

      {/* Filter Tags */}
      <div className="px-4 py-3 overflow-x-auto">
        <div className="flex gap-2">
          {filterTags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => setActiveFilter(tag.id)}
              className={cn(
                "flex-shrink-0 px-3 py-1.5 rounded-full text-sm border transition-colors",
                activeFilter === tag.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground border-border"
              )}
            >
              {tag.id === "images" && <ImageIcon className="w-3 h-3 mr-1 inline" />}
              {tag.label} ({formatCount(tag.count)})
            </button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div className="divide-y divide-border">
        {displayReviews.map((review) => {
          const isExpanded = expandedReviews.has(review.id);
          const shouldTruncate = review.comment.length > 150;

          return (
            <div key={review.id} className="p-4">
              {/* Review Header */}
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={review.avatar}
                  alt={review.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-foreground">{review.userName}</span>
                    {review.isVerifiedPurchase && (
                      <span className="flex items-center gap-0.5 text-xs text-tiktok-green">
                        <Check className="w-3 h-3" />
                        Compra verificada
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "w-3 h-3",
                            i < review.rating
                              ? "fill-tiktok-yellow text-tiktok-yellow"
                              : "text-border"
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">· {review.variant}</span>
                    <span className="text-xs text-muted-foreground">· {review.date}</span>
                  </div>
                </div>
              </div>

              {/* Review Comment */}
              <div className="mb-3">
                <p className={cn(
                  "text-sm text-foreground whitespace-pre-line",
                  !isExpanded && shouldTruncate && "line-clamp-3"
                )}>
                  {review.comment}
                </p>
                {shouldTruncate && (
                  <button
                    onClick={() => toggleExpandReview(review.id)}
                    className="text-primary text-sm mt-1"
                  >
                    {isExpanded ? "Ver menos" : "Ver mais"}
                  </button>
                )}
              </div>

              {/* Review Images */}
              {review.images.length > 0 && (
                <div className="flex gap-2 mb-3 overflow-x-auto">
                  {review.images.map((img) => (
                    <button
                      key={img.id}
                      onClick={() => setSelectedImage(img.url)}
                      className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden"
                    >
                      <img
                        src={img.url}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                      {img.isVideo && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Play className="w-6 h-6 text-white fill-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Review Actions */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => {
                    const newHelpful = new Set(helpfulReviews);
                    if (newHelpful.has(review.id)) {
                      newHelpful.delete(review.id);
                    } else {
                      newHelpful.add(review.id);
                    }
                    setHelpfulReviews(newHelpful);
                  }}
                  className={cn(
                    "flex items-center gap-1 text-sm transition-colors",
                    helpfulReviews.has(review.id) ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <ThumbsUp className={cn("w-4 h-4", helpfulReviews.has(review.id) && "fill-primary")} />
                  Útil ({(review.helpfulCount || 0) + (helpfulReviews.has(review.id) ? 1 : 0)})
                </button>
                <button
                  onClick={() => {
                    const newLiked = new Set(likedReviews);
                    if (newLiked.has(review.id)) {
                      newLiked.delete(review.id);
                    } else {
                      newLiked.add(review.id);
                    }
                    setLikedReviews(newLiked);
                  }}
                  className={cn(
                    "text-sm transition-colors",
                    likedReviews.has(review.id) ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {review.likes + (likedReviews.has(review.id) ? 1 : 0)} curtidas
                </button>
              </div>

              {/* Seller Replies */}
              {review.replies.length > 0 && (
                <div className="mt-3 ml-4 pl-4 border-l-2 border-primary/20">
                  {review.replies.map((reply) => (
                    <div key={reply.id} className="py-2">
                      <div className="flex items-center gap-2 mb-1">
                        <img
                          src={reply.authorAvatar}
                          alt=""
                          className="w-6 h-6 rounded-full"
                        />
                        <span className="font-medium text-sm text-foreground">
                          {reply.authorName}
                        </span>
                        {reply.isSeller && (
                          <span className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded">
                            Vendedor
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground">{reply.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{reply.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Load More Button */}
      {variant === "full" && filteredReviews.length > 5 && !showAllReviews && (
        <button
          onClick={() => setShowAllReviews(true)}
          className="w-full py-4 text-sm text-muted-foreground flex items-center justify-center gap-1 border-t border-border"
        >
          Ver mais avaliações
          <ChevronDown className="w-4 h-4" />
        </button>
      )}

      {/* Store Reviews Link - Preview Only */}
      {variant === "preview" && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-foreground text-sm">
              Avaliações da loja ({storeName})
            </span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>
      )}
    </div>
  );
};
