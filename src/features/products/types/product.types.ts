// src/features/products/types/product.types.ts
export interface ProductDto {
  id: string;
  name: string | null;
  brand: string | null;
  description: string | null;
  price: number;
  shippingPrice: number;
  productVisible: boolean;
  stockLevel: number;
  categoryDetails: string | null;
  metaKeywords: string | null;
  metaDescription: string | null;
  productUrl: string | null;
  createdAt: string;
  updatedAt: string;
  productImages: ProductImageDto[];
}

export interface ProductGridDto {
  id: string;
  name: string | null;
  productUrl: string | null;
  productVisible: boolean;
  price: number;
  originalUrl: string | null;
}

export interface ProductImageDto {
  id: string;
  originalUrl: string | null;
  displayOrder: number;
  isFeatured: boolean;
  altText: string | null;
  title: string | null;
  createdAt: string;
  updatedAt: string;
}
