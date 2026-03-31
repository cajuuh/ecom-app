import axios from "axios";

import { Product } from "../types/product";
import fallbackData from "./db.json";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 5000,
});

export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await api.get<Product[]>("/products");
    return response.data;
  } catch (error) {
    console.warn(
      "FakeStoreAPI is down or unreachable. Using fallback local data.",
      error,
    );
    return fallbackData as Product[];
  }
}
