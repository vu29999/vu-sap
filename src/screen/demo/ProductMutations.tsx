import { useState } from "react";
import {
  useAddProduct,
  useUpdateProduct,
  useDeleteProduct,
} from "@/hooks/api/useProductApi";
import { useProductStore } from "@/store/api/productStore";

export const ProductMutations = () => {
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState(0);
  const [updateId, setUpdateId] = useState<number | undefined>(undefined);
  const [updateTitle, setUpdateTitle] = useState("");
  const [deleteId, setDeleteId] = useState<number | undefined>(undefined);

  const { products } = useProductStore();

  // Mutations
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTitle) return;

    addProduct.mutate({
      title: newTitle,
      price: newPrice,
      description: `Demo product created at ${new Date().toISOString()}`,
      category: "demo",
      brand: "Demo Brand",
      stock: 100,
    });

    // Clear form after submission
    if (!addProduct.isPending) {
      setNewTitle("");
      setNewPrice(0);
    }
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!updateId || !updateTitle) return;

    updateProduct.mutate({
      id: updateId,
      data: {
        title: updateTitle,
      },
    });

    // Clear form after submission
    if (!updateProduct.isPending) {
      setUpdateId(undefined);
      setUpdateTitle("");
    }
  };

  const handleDeleteProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!deleteId) return;

    deleteProduct.mutate(deleteId);

    // Clear form after submission
    if (!deleteProduct.isPending) {
      setDeleteId(undefined);
    }
  };

  return (
    <div className="mt-8 space-y-8">
      <h2 className="text-xl font-semibold">Product Mutations</h2>

      {/* Add Product Form */}
      <div className="rounded-lg border p-4">
        <h3 className="mb-4 text-lg font-medium">Add New Product</h3>
        <form onSubmit={handleAddProduct} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Price</label>
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(Number(e.target.value))}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2"
              required
            />
          </div>
          <button
            type="submit"
            disabled={addProduct.isPending}
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            {addProduct.isPending ? "Adding..." : "Add Product"}
          </button>
          {addProduct.isSuccess && (
            <div className="mt-2 text-green-600">
              Product added successfully! ID: {addProduct.data.id}
            </div>
          )}
          {addProduct.isError && (
            <div className="mt-2 text-red-600">
              Error: {addProduct.error.message}
            </div>
          )}
        </form>
      </div>

      {/* Update Product Form */}
      <div className="rounded-lg border p-4">
        <h3 className="mb-4 text-lg font-medium">Update Product</h3>
        <form onSubmit={handleUpdateProduct} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Product ID</label>
            <select
              value={updateId || ""}
              onChange={(e) => setUpdateId(Number(e.target.value))}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2"
              required
            >
              <option value="">Select a product</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.id} - {product.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">New Title</label>
            <input
              type="text"
              value={updateTitle}
              onChange={(e) => setUpdateTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2"
              required
            />
          </div>
          <button
            type="submit"
            disabled={updateProduct.isPending}
            className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            {updateProduct.isPending ? "Updating..." : "Update Product"}
          </button>
          {updateProduct.isSuccess && (
            <div className="mt-2 text-green-600">
              Product updated successfully! ID: {updateProduct.data.id}
            </div>
          )}
          {updateProduct.isError && (
            <div className="mt-2 text-red-600">
              Error: {updateProduct.error.message}
            </div>
          )}
        </form>
      </div>

      {/* Delete Product Form */}
      <div className="rounded-lg border p-4">
        <h3 className="mb-4 text-lg font-medium">Delete Product</h3>
        <form onSubmit={handleDeleteProduct} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Product ID</label>
            <select
              value={deleteId || ""}
              onChange={(e) => setDeleteId(Number(e.target.value))}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2"
              required
            >
              <option value="">Select a product</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.id} - {product.title}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={deleteProduct.isPending}
            className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            {deleteProduct.isPending ? "Deleting..." : "Delete Product"}
          </button>
          {deleteProduct.isSuccess && (
            <div className="mt-2 text-green-600">
              Product deleted successfully! ID: {deleteProduct.data.id}
            </div>
          )}
          {deleteProduct.isError && (
            <div className="mt-2 text-red-600">
              Error: {deleteProduct.error.message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
