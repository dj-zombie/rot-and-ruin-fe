export interface OrderDto {
  id: string;
  userId?: string | null;
  status: OrderStatus;
  items: OrderItemDto[];
  subTotal: number;
  shippingTotal: number;
  total: number;
  shippingAddress: ShippingAddressDto;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItemDto {
  id: string;
  productId: string;
  productName?: string | null;
  productUrl?: string | null;
  originalUrl?: string | null;
  quantity: number;
  priceAtTimeOfPurchase: number;
  shippingPriceAtTimeOfPurchase: number;
  subTotal: number;
  shippingTotal: number;
  total: number;
}

export enum OrderStatus {
  Pending = 0,
  Processing = 1,
  Shipped = 2,
  Delivered = 3,
  Cancelled = 4,
  Refunded = 5,
}

export interface CreateOrderRequest {
  shippingAddress: ShippingAddressDto;
}

export interface ShippingAddressDto {
  id: string;
  fullName?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
}
