import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProducts, deleteProduct, updateProduct } from "../api/temp";
import EditProduct from "./EditProduct.jsx";

const Products = () => {
  const queryClient = useQueryClient();
  const {
    data = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });

  const updateMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });

  const [editId, setEditId] = useState(null);

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">Error loading products</p>
    );

  return (
    <div className="max-w-5xl mx-auto p-4 mt-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <table className="w-full border-collapse border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-2 border">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-16 h-16 object-cover rounded"
                />
              </td>
              <td className="p-2 border">{p.title}</td>
              <td className="p-2 border">${p.price}</td>
              <td className="p-2 border flex gap-2">
                <button
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                  onClick={() => setEditId(String(p.id))} // ✅
                >
                  Edit
                </button>
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => deleteMutation.mutate(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

  {editId && (
  <EditProduct
    product={data.find((p) => p.id === editId)}
    onClose={() => setEditId(null)}
    updateMutation={updateMutation} 
  />
)}
    </div>
  );
};

export default Products;
