import { useEffect, useState } from "react";

import { fetchProducts } from "../services/api";
import { Product } from "../types/product";

type UseProductsResult = {
  products: Product[];
  isLoading: boolean;
  isRefreshing: boolean;
  errorMessage: string;
  reloadProducts: () => Promise<void>;
  refreshProducts: () => Promise<void>;
};

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadProducts = async (refreshOnly: boolean) => {
    if (refreshOnly) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    setErrorMessage("");

    try {
      const response = await fetchProducts();
      setProducts(response);
    } catch (error) {
      setErrorMessage(
        "Nao foi possivel carregar os produtos. Tente novamente.",
      );
    } finally {
      if (refreshOnly) {
        setIsRefreshing(false);
      } else {
        setIsLoading(false);
      }
    }
  };

  const reloadProducts = async () => {
    await loadProducts(false);
  };

  const refreshProducts = async () => {
    await loadProducts(true);
  };

  useEffect(() => {
    void loadProducts(false);
  }, []);

  return {
    products,
    isLoading,
    isRefreshing,
    errorMessage,
    reloadProducts,
    refreshProducts,
  };
}
