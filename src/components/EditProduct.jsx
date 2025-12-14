import { useState } from "react";

const EditProduct = ({ product, onClose, updateMutation }) => {
  if (!product) return null;

  const [title, setTitle] = useState(product.title || "");
  const [price, setPrice] = useState(String(product.price || ""));
  const [image, setImage] = useState(product.image || "");

  const handleSave = () => {
    updateMutation.mutate({
      id: product.id,
      updates: {
        title,
        price: Number(price),
        image,
      },
    });
    onClose(); 
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">Edit Product</h2>
        <div className="flex flex-col gap-3">
          <label className="flex flex-col">
            Title:
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-2 rounded mt-1"
            />
          </label>
          <label className="flex flex-col">
            Price:
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="border p-2 rounded mt-1"
            />
          </label>
          <label className="flex flex-col">
            Image URL:
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="border p-2 rounded mt-1"
            />
          </label>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            className="bg-gray-400 text-white px-4 py-2 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;
