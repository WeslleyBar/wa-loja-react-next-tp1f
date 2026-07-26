import { productsApi } from "@/app/services/api";
import type { Product } from "@/types/products";

export async function getProducts(): Promise<Product[]> {
  const response = await productsApi.get<Product[]>("/produto");
  return response.data;
}

export async function getProductByName(productName: string): Promise<Product> {
  const response = await productsApi.get<Product>(`/produto/${encodeURIComponent(productName)}`);
  return response.data;
}
