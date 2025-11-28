import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { productApi } from "@/api/product.api";
import { useProductStore } from "@/store/api/productStore";
import {
  Product,
  ProductCategory,
  ProductsResponse,
} from "@/types/api/product.types";

/**
 * Custom hook to fetch all products with pagination
 */
export const useProducts = (options?: {
  limit?: number;
  skip?: number;
  select?: string;
  enabled?: boolean;
}) => {
  const { setProducts, setLoading, setError } = useProductStore();

  const query = useQuery<ProductsResponse, Error>({
    queryKey: ["products", options?.limit, options?.skip, options?.select],
    queryFn: async () => {
      return productApi.getAllProducts({
        limit: options?.limit,
        skip: options?.skip,
        select: options?.select,
      });
    },
    enabled: options?.enabled !== false,
  });

  // Use the query data to update the store when it changes
  useEffect(() => {
    // Update loading state based on query status
    setLoading(query.isLoading || query.isFetching);

    if (query.data) {
      setProducts(
        query.data.products,
        query.data.total,
        query.data.skip,
        query.data.limit,
      );
    }

    if (query.error && query.error instanceof Error) {
      setError(query.error.message);
    } else if (!query.isLoading && !query.isFetching) {
      setError(null);
    }
  }, [
    query.data,
    query.error,
    query.isLoading,
    query.isFetching,
    setProducts,
    setLoading,
    setError,
  ]);

  return query;
};

/**
 * Custom hook to fetch a single product by ID
 */
export const useProduct = (id: number, enabled = true) => {
  const { setSelectedProduct, setLoading, setError } = useProductStore();
  const query = useQuery<Product, Error>({
    queryKey: ["product", id],
    queryFn: async () => {
      return productApi.getProduct(id);
    },
    enabled,
  });

  useEffect(() => {
    // Update loading state based on query status
    setLoading(query.isLoading || query.isFetching);

    if (query.data) {
      setSelectedProduct(query.data);
    }

    if (query.error && query.error instanceof Error) {
      setError(query.error.message);
    } else if (!query.isLoading && !query.isFetching) {
      setError(null);
    }
  }, [
    query.data,
    query.error,
    query.isLoading,
    query.isFetching,
    setSelectedProduct,
    setLoading,
    setError,
  ]);

  return query;
};

/**
 * Custom hook to search products
 */
export const useSearchProducts = (query: string, enabled = false) => {
  const { setProducts, setLoading, setError } = useProductStore();

  const searchQuery = useQuery<ProductsResponse, Error>({
    queryKey: ["products", "search", query],
    queryFn: async () => {
      return productApi.searchProducts(query);
    },
    enabled: !!query && enabled,
  });

  useEffect(() => {
    // Update loading state based on query status
    setLoading(searchQuery.isLoading || searchQuery.isFetching);

    if (searchQuery.data) {
      setProducts(
        searchQuery.data.products,
        searchQuery.data.total,
        searchQuery.data.skip,
        searchQuery.data.limit,
      );
    }

    if (searchQuery.error && searchQuery.error instanceof Error) {
      setError(searchQuery.error.message);
    } else if (!searchQuery.isLoading && !searchQuery.isFetching) {
      setError(null);
    }
  }, [
    searchQuery.data,
    searchQuery.error,
    searchQuery.isLoading,
    searchQuery.isFetching,
    setProducts,
    setLoading,
    setError,
  ]);

  return searchQuery;
};

/**
 * Custom hook to fetch products by category
 */
export const useProductsByCategory = (category: string, enabled = true) => {
  const { setProducts, setLoading, setError } = useProductStore();

  const query = useQuery<ProductsResponse, Error>({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      return productApi.getProductsByCategory(category);
    },
    enabled: !!category && enabled,
  });

  useEffect(() => {
    // Update loading state based on query status
    setLoading(query.isLoading || query.isFetching);

    if (query.data) {
      setProducts(
        query.data.products,
        query.data.total,
        query.data.skip,
        query.data.limit,
      );
    }

    if (query.error && query.error instanceof Error) {
      setError(query.error.message);
    } else if (!query.isLoading && !query.isFetching) {
      setError(null);
    }
  }, [
    query.data,
    query.error,
    query.isLoading,
    query.isFetching,
    setProducts,
    setLoading,
    setError,
  ]);

  return query;
};

/**
 * Custom hook to fetch all product categories
 */
export const useProductCategories = (enabled = true) => {
  const { setCategories, setCategoryDetails, setLoading, setError } =
    useProductStore();

  const query = useQuery<ProductCategory[], Error>({
    queryKey: ["products", "categories"],
    queryFn: async () => {
      return productApi.getProductCategories();
    },
    enabled,
  });

  useEffect(() => {
    // Update loading state based on query status
    setLoading(query.isLoading || query.isFetching);

    if (query.data) {
      // Extract just the slugs for backward compatibility with any code using categories as strings
      const categoryNames = query.data.map((cat) => cat.slug);
      setCategories(categoryNames);
      setCategoryDetails(query.data);
    }

    if (query.error && query.error instanceof Error) {
      setError(query.error.message);
    } else if (!query.isLoading && !query.isFetching) {
      setError(null);
    }
  }, [
    query.data,
    query.error,
    query.isLoading,
    query.isFetching,
    setCategories,
    setCategoryDetails,
    setLoading,
    setError,
  ]);

  return query;
};

/**
 * Custom hook to add a new product (simulate)
 */
export const useAddProduct = () => {
  const queryClient = useQueryClient();
  const { addProduct } = useProductStore();

  return useMutation<Product, Error, Partial<Product>>({
    mutationFn: async (newProduct) => {
      return productApi.addProduct(newProduct);
    },
    onSuccess: (data) => {
      addProduct(data);
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};

/**
 * Custom hook to update a product (simulate)
 */
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  const { updateProduct } = useProductStore();

  return useMutation<Product, Error, { id: number; data: Partial<Product> }>({
    mutationFn: async ({ id, data }) => {
      return productApi.updateProduct(id, data);
    },
    onSuccess: (data) => {
      updateProduct(data);
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", data.id] });
    },
  });
};

/**
 * Custom hook to delete a product (simulate)
 */
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  const { removeProduct } = useProductStore();

  return useMutation<
    Product & { isDeleted: boolean; deletedOn: string },
    Error,
    number
  >({
    mutationFn: async (id) => {
      return productApi.deleteProduct(id);
    },
    onSuccess: (data) => {
      if (data.isDeleted) {
        removeProduct(data.id);
        queryClient.invalidateQueries({ queryKey: ["products"] });
      }
    },
  });
};
