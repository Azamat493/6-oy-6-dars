import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProduct } from "../api/temp";

const AddProduct = () => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const mutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setTitle("");
      setPrice("");
      setImage("");
    },
  });

  return (
    <div className="max-w-2xl mx-auto p-4 mt-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-2">Add Product</h2>
      <div className="flex flex-col gap-2">
        <input
          className="border px-2 py-1 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="border px-2 py-1 rounded"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          className="border px-2 py-1 rounded"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-3 py-1 rounded mt-2"
          onClick={() =>
            mutation.mutate({ title, price: Number(price), image })
          }
        >
          Add Product
        </button>
      </div>
    </div>
  );
};

export default AddProduct;
