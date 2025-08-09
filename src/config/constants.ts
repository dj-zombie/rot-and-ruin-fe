export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
export const STRIPE_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "";

export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  CART: "/cart",
  CHECKOUT: "/checkout",
  ORDERS: "/orders",
  LOGIN: "/login",
  REGISTER: "/register",
  ADMIN: {
    DASHBOARD: "/admin",
    PRODUCTS: "/admin/products",
  },
} as const;

export const QUERY_KEYS = {
  AUTH: {
    ME: ["auth", "me"],
  },
  PRODUCTS: {
    ALL: ["products"],
    GRID: ["products", "grid"],
    BY_ID: (id: string) => ["products", id],
  },
  CART: {
    BY_ID: (id: string) => ["cart", id],
  },
  ORDERS: {
    ALL: ["orders"],
    BY_ID: (id: string) => ["orders", id],
  },
} as const;
