// import { useEffect } from "react";
import {
  useProducts,
  useProduct,
  // useSearchProducts,
  // useProductsByCategory,
  useProductCategories,
} from "@/hooks/api/useProductApi";
import { useProductStore } from "@/store/api/productStore";
import { ProductMutations } from "@/screen/demo/ProductMutations";

export const ProductsDemo = () => {
  // Get all products with pagination
  const productsQuery = useProducts({ limit: 5 });

  // Get a specific product (example with ID 1)
  const productQuery = useProduct(1);

  // Search for products
  // const searchQuery = useSearchProducts("phone", true);

  // Get products by category
  // const categoryQuery = useProductsByCategory("Fragrances", true);

  // Get all categories
  const categoriesQuery = useProductCategories();

  // Access products from the store
  const {
    products,
    selectedProduct,
    // categories,
    categoryDetails,
    // isLoading,
    error,
    total,
  } = useProductStore();

  // Get combined loading state from queries
  const isDataLoading =
    productsQuery.isLoading ||
    productQuery.isLoading ||
    categoriesQuery.isLoading;

  // Loading state for individual refresh actions
  const isRefreshingProducts =
    !productsQuery.isLoading && productsQuery.isFetching;
  const isRefreshingCategories =
    !categoriesQuery.isLoading && categoriesQuery.isFetching;

  // Show loading only for initial data fetch, not for refreshes
  if (isDataLoading && (!products.length || !selectedProduct)) {
    return <div className="p-4">Loading initial data...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">Error: {error}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Products Demo</h1>

      <div className="mb-8">
        <h2 className="mb-2 text-xl font-semibold">All Products</h2>
        <p className="mb-2 text-gray-600">Total products: {total}</p>

        {isRefreshingProducts && (
          <div className="mb-2 text-blue-500">Refreshing products...</div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="rounded-lg border p-4 shadow-sm">
              <h3 className="font-semibold">{product.title}</h3>
              <p className="mb-2 text-sm text-gray-700">{product.category}</p>
              <p className="font-medium">${product.price}</p>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <div className="mb-8">
          <h2 className="mb-2 text-xl font-semibold">Selected Product</h2>
          <div className="rounded-lg border p-4 shadow-sm">
            <h3 className="font-semibold">{selectedProduct.title}</h3>
            <p className="mb-2 text-sm text-gray-700">
              {selectedProduct.description}
            </p>
            <p className="mb-2 font-medium">${selectedProduct.price}</p>
            <p className="text-sm">Brand: {selectedProduct.brand}</p>
            <p className="text-sm">Rating: {selectedProduct.rating}</p>
            <p className="text-sm">Stock: {selectedProduct.stock}</p>
          </div>
        </div>
      )}

      {categoryDetails && categoryDetails.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-2 text-xl font-semibold">Categories</h2>

          {isRefreshingCategories && (
            <div className="mb-2 text-green-500">Refreshing categories...</div>
          )}

          <div className="flex flex-wrap gap-2">
            {categoryDetails.map((category, index) => (
              <span
                key={index}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm"
              >
                {category.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 space-y-2">
        <button
          onClick={() => productsQuery.refetch()}
          className="mr-2 rounded bg-blue-500 px-4 py-2 text-white"
          disabled={productsQuery.isFetching}
        >
          Refresh Products
        </button>

        <button
          onClick={() => categoriesQuery.refetch()}
          className="rounded bg-green-500 px-4 py-2 text-white"
          disabled={categoriesQuery.isFetching}
        >
          Refresh Categories
        </button>
      </div>

      {/* Add the product mutations demo */}
      <ProductMutations />
    </div>
  );
};
