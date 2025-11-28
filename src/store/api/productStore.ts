import { create } from "zustand";
import { Product, ProductCategory } from "@/types/api/product.types";

interface ProductStore {
  // State
  products: Product[];
  selectedProduct: Product | null;
  categories: string[];
  categoryDetails: ProductCategory[];
  isLoading: boolean;
  error: string | null;
  total: number;
  skip: number;
  limit: number;

  // Actions
  setProducts: (
    products: Product[],
    total: number,
    skip: number,
    limit: number,
  ) => void;
  setSelectedProduct: (product: Product | null) => void;
  setCategories: (categories: string[]) => void;
  setCategoryDetails: (categoryDetails: ProductCategory[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearProducts: () => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  removeProduct: (id: number) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  // Initial state
  products: [],
  selectedProduct: null,
  categories: [],
  categoryDetails: [],
  isLoading: false,
  error: null,
  total: 0,
  skip: 0,
  limit: 0,

  // Actions
  setProducts: (products, total, skip, limit) =>
    set({
      products,
      total,
      skip,
      limit,
      isLoading: false,
      error: null,
    }),

  setSelectedProduct: (selectedProduct) => set({ selectedProduct }),

  setCategories: (categories) => set({ categories }),

  setCategoryDetails: (categoryDetails) => set({ categoryDetails }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error, isLoading: false }),

  clearProducts: () =>
    set({
      products: [],
      total: 0,
      skip: 0,
      limit: 0,
    }),

  addProduct: (product) =>
    set((state) => ({
      products: [...state.products, product],
      total: state.total + 1,
    })),

  updateProduct: (updatedProduct) =>
    set((state) => ({
      products: state.products.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
      selectedProduct:
        state.selectedProduct?.id === updatedProduct.id
          ? updatedProduct
          : state.selectedProduct,
    })),

  removeProduct: (id) =>
    set((state) => ({
      products: state.products.filter((product) => product.id !== id),
      total: state.total - 1,
      selectedProduct:
        state.selectedProduct?.id === id ? null : state.selectedProduct,
    })),
}));
