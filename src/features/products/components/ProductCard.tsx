"use client";

import Link from "next/link";
import { ProductGridDto } from "../types/product.types";
import { ROUTES } from "@/config/constants";
import { formatCurrency } from "@/shared/lib/utils";
import { OptimizedImage } from "@/shared/components/ui/OptimizedImage";

interface ProductCardProps {
  product: ProductGridDto;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={ROUTES.PRODUCT_DETAIL(product.id)} className="group">
      <div className="bg-neutral-900 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
        <div className="aspect-square relative overflow-hidden bg-gray-100">
          <OptimizedImage
            src={product.originalUrl}
            alt={product.name || "Product"}
            fill
            className="object-cover group-hover:scale-105 transition-transform"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            format="webp"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-300 line-clamp-2">
            {product.name || "Unnamed Product"}
          </h3>
          <p className="mt-1 text-lg font-semibold">
            {formatCurrency(product.price)}
          </p>
        </div>
      </div>
    </Link>
  );
}
