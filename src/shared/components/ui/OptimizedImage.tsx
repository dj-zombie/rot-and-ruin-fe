"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import { PlaceholderValue } from "next/dist/shared/lib/get-img-props";

interface OptimizedImageProps {
  src: string | null | undefined;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  placeholder?: PlaceholderValue;
  format?: "webp" | "jpeg" | "png";
  variant?: "thumb" | "grid" | "detail" | "custom";
  quality?: number;
}
export function OptimizedImage({
  src,
  alt,
  width = 400,
  height = 400,
  format = "webp",
  quality = 80,
  variant = "custom",
  className = "object-cover",
  placeholder = "blur",
  fill = false,
  ...props
}: OptimizedImageProps) {
  const getOptimizedUrl = () => {
    if (!src) return "/placeholder-product.png";

    // For S3 URLs with pre-processed sizes
    if (src.startsWith("https://") && variant !== "custom") {
      // Use pre-processed URL if available
      const baseUrl = src.substring(0, src.lastIndexOf("."));
      const extension = src.substring(src.lastIndexOf("."));

      const params = new URLSearchParams();
      params.append("width", width.toString());
      params.append("height", height.toString());
      params.append("format", format);
      params.append("quality", quality.toString());
      // Add version or timestamp if images change
      // params.append('v', '1');

      return `${baseUrl}-${variant}${extension}`;
    }

    // For custom sizes, use transformation API with CDN
    const cdnUrl =
      process.env.NEXT_PUBLIC_CDN_URL || process.env.NEXT_PUBLIC_API_URL;
    const encodedPath = encodeURIComponent(src);

    return `${cdnUrl}/api/images/${encodedPath}?width=${width}&height=${height}&format=webp&q=80`;
  };

  return (
    <Image
      {...props}
      src={getOptimizedUrl()}
      className={className}
      fill={fill}
      placeholder={placeholder}
      alt={alt}
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..." // Generate tiny base64
    />
  );
}

/*export function OptimizedImage({
  src,
  alt,
  width = 400,
  height = 400,
  className,
  sizes,
  priority = false,
  fill = false,
  format = "webp",
  quality = 80,
}: OptimizedImageProps) {
  const [error, setError] = useState(false);

  const getOptimizedUrl = () => {
    if (!src || error) {
      return "/placeholder-product.png";
    }

    // If it's already a full URL (S3), decode and use it
    if (src.startsWith("http://") || src.startsWith("https://")) {
      const decodedUrl = decodeURIComponent(src);

      // If it's an S3 URL, we can't transform it through our API
      if (decodedUrl.includes("s3.amazonaws.com")) {
        return decodedUrl;
      }
    }

    // For local images, use the transformation API
    const encodedPath = encodeURIComponent(src);
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

    // Build the transformation URL
    const params = new URLSearchParams();
    if (!fill) {
      params.append("width", width.toString());
      params.append("height", height.toString());
    } else {
      // For fill mode, use a larger size that will be constrained by the container
      params.append("width", "1200");
      params.append("height", "1200");
    }
    params.append("format", format);
    params.append("quality", quality.toString());

    return `${baseUrl}/api/images/${encodedPath}?${params.toString()}`;
  };

  const imageProps = fill ? { fill: true } : { width, height };

  return (
    <Image
      {...imageProps}
      src={getOptimizedUrl()}
      alt={alt}
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}
*/
