import {
  Product,
  ProductCategory,
  ProductsResponse,
} from "@/types/api/product.types";
import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const productApi = {
  /**
   * Get all products with pagination
   */
  getAllProducts: async (options?: {
    limit?: number;
    skip?: number;
    select?: string;
  }) => {
    const { limit, skip, select } = options || {};
    const params = new URLSearchParams();

    if (limit !== undefined) params.append("limit", limit.toString());
    if (skip !== undefined) params.append("skip", skip.toString());
    if (select) params.append("select", select);

    const queryString = params.toString();
    const url = `${BASE_URL}/products${queryString ? `?${queryString}` : ""}`;

    const response = await axios.get<ProductsResponse>(url);
    return response.data;
  },

  /**
   * Get a single product by ID
   */
  getProduct: async (id: number) => {
    const response = await axios.get<Product>(`${BASE_URL}/products/${id}`);
    return response.data;
  },

  /**
   * Search products by query
   */
  searchProducts: async (query: string) => {
    const response = await axios.get<ProductsResponse>(
      `${BASE_URL}/products/search?q=${query}`,
    );
    return response.data;
  },

  /**
   * Get products by category
   */
  getProductsByCategory: async (category: string) => {
    const response = await axios.get<ProductsResponse>(
      `${BASE_URL}/products/category/${category}`,
    );
    return response.data;
  },

  /**
   * Get all product categories
   */
  getProductCategories: async () => {
    const response = await axios.get<ProductCategory[]>(
      `${BASE_URL}/products/categories`,
    );
    return response.data;
  },

  /**
   * Add a new product
   */
  addProduct: async (newProduct: Partial<Product>) => {
    const response = await axios.post<Product>(
      `${BASE_URL}/products/add`,
      newProduct,
    );
    return response.data;
  },

  /**
   * Update an existing product
   */
  updateProduct: async (id: number, data: Partial<Product>) => {
    const response = await axios.put<Product>(
      `${BASE_URL}/products/${id}`,
      data,
    );
    return response.data;
  },

  /**
   * Delete a product
   */
  deleteProduct: async (id: number) => {
    const response = await axios.delete<
      Product & { isDeleted: boolean; deletedOn: string }
    >(`${BASE_URL}/products/${id}`);
    return response.data;
  },
};
