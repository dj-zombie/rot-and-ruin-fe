import { apiClient } from "@/shared/lib/api-client";
import { ProductDto, ProductGridDto } from "../types/product.types";

export const productsApi = {
  getGrid: () => apiClient.get<ProductGridDto[]>("/api/Products/grid"),

  getAll: () => apiClient.get<ProductDto[]>("/api/Products"),

  getById: (id: string) => apiClient.get<ProductDto>(`/api/Products/${id}`),

  create: (data: FormData) =>
    apiClient.post<ProductDto>("/api/Products", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  delete: (productId: string) => apiClient.delete(`/api/Products/${productId}`),

  uploadImage: (productId: string, data: FormData) =>
    apiClient.post(`/products/${productId}/images`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  deleteImage: (productId: string, imageId: string) =>
    apiClient.delete(`/products/${productId}/images/${imageId}`),

  updateImageOrder: (productId: string, imageId: string, order: number) =>
    apiClient.put(`/products/${productId}/images/${imageId}/order`, { order }),
};
