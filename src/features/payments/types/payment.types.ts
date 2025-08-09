export interface PaymentIntentDto {
  clientSecret?: string | null;
  paymentIntentId?: string | null;
}

export interface CreateCheckoutSessionRequest {
  cartId: string;
  successUrl: string;
  cancelUrl: string;
}

export interface CreatePaymentIntentRequest {
  cartId: string;
}
