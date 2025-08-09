export interface CartDto {
  id: string;
  items: CartItemDto[];
  paymentIntentId?: string | null;
  clientSecret?: string | null;
  subTotal: number;
  shippingTotal: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartItemDto {
  id: string;
  productId: string;
  productName?: string | null;
  productUrl?: string | null;
  originalUrl?: string | null;
  quantity: number;
  price: number;
  shippingPrice: number;
  subTotal: number;
  shippingTotal: number;
  total: number;
}

export interface AddCartItemRequest {
  productId: string;
  quantity: number;
}
