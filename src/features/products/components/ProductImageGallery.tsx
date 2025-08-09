"use client";

import { useState } from "react";
import { ProductImageDto } from "../types/product.types";
import { OptimizedImage } from "@/shared/components/ui/OptimizedImage";
import { cn } from "@/shared/lib/utils";

interface ProductImageGalleryProps {
  images: ProductImageDto[];
  productName: string;
}

export function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
        <OptimizedImage
          src={null}
          alt={productName}
          width={600}
          height={600}
          className="rounded-lg"
        />
      </div>
    );
  }

  const sortedImages = [...images].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
  const currentImage = sortedImages[selectedImage];

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="aspect-square relative overflow-hidden bg-gray-100 rounded-lg">
        <OptimizedImage
          src={currentImage.originalUrl}
          alt={currentImage.altText || productName}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
          format="webp"
        />
      </div>

      {/* Thumbnails */}
      {sortedImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {sortedImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedImage(index)}
              className={cn(
                "aspect-square relative overflow-hidden rounded-md bg-gray-100 border-2",
                selectedImage === index ? "border-black" : "border-transparent",
              )}
            >
              <OptimizedImage
                src={image.originalUrl}
                alt={image.altText || `${productName} ${index + 1}`}
                fill
                className="object-cover"
                sizes="100px"
                format="webp"
                quality={60}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
