import axios from "axios";

import { Product } from "../types/product";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 10000,
});

export async function fetchProducts(): Promise<Product[]> {
  const response = await api.get<Product[]>("/products");
  return response.data;
}
