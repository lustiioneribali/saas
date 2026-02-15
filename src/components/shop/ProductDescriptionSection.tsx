import { useState } from "react";
import { ChevronDown, ChevronRight, Package, Check } from "lucide-react";
import { ProductDescription } from "@/data/products/types";
import { ProductCard } from "./ProductCard";
import { Product } from "@/data/storeData";
import { cn } from "@/lib/utils";

interface ProductDescriptionSectionProps {
  description: string;
  productDescription?: ProductDescription;
  relatedProducts: Product[];
}

export const ProductDescriptionSection = ({
  description,
  productDescription,
  relatedProducts,
}: ProductDescriptionSectionProps) => {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["highlights"]));
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  // Se não tiver productDescription, usa o formato antigo
  if (!productDescription) {
    return (
      <div className="p-4">
        <div className={cn(
          "text-sm text-foreground leading-relaxed whitespace-pre-line",
          !showFullDescription && "line-clamp-[10]"
        )}>
          {description}
        </div>
        <button
          onClick={() => setShowFullDescription(!showFullDescription)}
          className="w-full mt-4 py-2 text-sm text-muted-foreground flex items-center justify-center gap-1"
        >
          Ver {showFullDescription ? "menos" : "mais"}
          <ChevronDown className={cn("w-4 h-4 transition-transform", showFullDescription && "rotate-180")} />
        </button>

        {relatedProducts.length > 0 && (
          <div className="mt-6">
            <h3 className="font-medium text-foreground mb-4">Você também pode gostar</h3>
            <div className="grid grid-cols-2 gap-3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} variant="grid" />
              ))}
            </div>
          </div>
        )}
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

      {/* Short Description */}
      <div className="p-4 border-b border-border">
        <p className="text-sm text-foreground leading-relaxed">
          {productDescription.shortDescription}
        </p>
      </div>

      {/* Highlights Section */}
      <div className="border-b border-border">
        <button
          onClick={() => toggleSection("highlights")}
          className="w-full p-4 flex items-center justify-between"
        >
          <h3 className="font-medium text-foreground">Destaques do Produto</h3>
          <ChevronDown className={cn(
            "w-5 h-5 text-muted-foreground transition-transform",
            expandedSections.has("highlights") && "rotate-180"
          )} />
        </button>
        
        {expandedSections.has("highlights") && productDescription.highlights.length > 0 && (
          <div className="px-4 pb-4 space-y-3">
            {productDescription.highlights.map((highlight, idx) => (
              <div key={idx} className="flex gap-3">
                <span className="text-xl flex-shrink-0">{highlight.icon || "✓"}</span>
                <div>
                  <p className="font-medium text-foreground text-sm">{highlight.title}</p>
                  <p className="text-xs text-muted-foreground">{highlight.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full Description */}
      <div className="border-b border-border">
        <button
          onClick={() => toggleSection("description")}
          className="w-full p-4 flex items-center justify-between"
        >
          <h3 className="font-medium text-foreground">Descrição Completa</h3>
          <ChevronDown className={cn(
            "w-5 h-5 text-muted-foreground transition-transform",
            expandedSections.has("description") && "rotate-180"
          )} />
        </button>
        
        {expandedSections.has("description") && (
          <div className="px-4 pb-4">
            <div className={cn(
              "text-sm text-foreground leading-relaxed whitespace-pre-line",
              !showFullDescription && "line-clamp-[15]"
            )}>
              {productDescription.fullDescription}
            </div>
            {productDescription.fullDescription.length > 500 && (
              <button
                onClick={() => setShowFullDescription(!showFullDescription)}
                className="mt-2 text-sm text-primary"
              >
                {showFullDescription ? "Ver menos" : "Ver mais"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Description Images */}
      {productDescription.descriptionImages.length > 0 && (
        <div className="border-b border-border">
          <button
            onClick={() => toggleSection("images")}
            className="w-full p-4 flex items-center justify-between"
          >
            <h3 className="font-medium text-foreground">Imagens do Produto</h3>
            <ChevronDown className={cn(
              "w-5 h-5 text-muted-foreground transition-transform",
              expandedSections.has("images") && "rotate-180"
            )} />
          </button>
          
          {expandedSections.has("images") && (
            <div className="px-4 pb-4">
              <div className="grid grid-cols-2 gap-2">
                {productDescription.descriptionImages.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(img.url)}
                    className="aspect-square rounded-lg overflow-hidden"
                  >
                    <img
                      src={img.url}
                      alt={img.alt || ""}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Specifications */}
      {productDescription.specifications.length > 0 && (
        <div className="border-b border-border">
          <button
            onClick={() => toggleSection("specs")}
            className="w-full p-4 flex items-center justify-between"
          >
            <h3 className="font-medium text-foreground">Especificações Técnicas</h3>
            <ChevronDown className={cn(
              "w-5 h-5 text-muted-foreground transition-transform",
              expandedSections.has("specs") && "rotate-180"
            )} />
          </button>
          
          {expandedSections.has("specs") && (
            <div className="px-4 pb-4">
              <div className="divide-y divide-border">
                {productDescription.specifications.map((spec, idx) => (
                  <div key={idx} className="py-2 flex justify-between text-sm">
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="text-foreground font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Package Contents */}
      {productDescription.packageContents && productDescription.packageContents.length > 0 && (
        <div className="border-b border-border">
          <button
            onClick={() => toggleSection("package")}
            className="w-full p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-muted-foreground" />
              <h3 className="font-medium text-foreground">O Que Vem na Caixa</h3>
            </div>
            <ChevronDown className={cn(
              "w-5 h-5 text-muted-foreground transition-transform",
              expandedSections.has("package") && "rotate-180"
            )} />
          </button>
          
          {expandedSections.has("package") && (
            <div className="px-4 pb-4">
              <ul className="space-y-2">
                {productDescription.packageContents.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-tiktok-green flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Additional Info */}
      {productDescription.additionalInfo && (
        <div className="border-b border-border">
          <button
            onClick={() => toggleSection("additional")}
            className="w-full p-4 flex items-center justify-between"
          >
            <h3 className="font-medium text-foreground">Informações Adicionais</h3>
            <ChevronDown className={cn(
              "w-5 h-5 text-muted-foreground transition-transform",
              expandedSections.has("additional") && "rotate-180"
            )} />
          </button>
          
          {expandedSections.has("additional") && (
            <div className="px-4 pb-4">
              <p className="text-sm text-foreground whitespace-pre-line">
                {productDescription.additionalInfo}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="p-4">
          <h3 className="font-medium text-foreground mb-4">Você também pode gostar</h3>
          <div className="grid grid-cols-2 gap-3">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} variant="grid" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
