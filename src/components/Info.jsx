import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/temp";

const Info = () => {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error loading products</p>;

  const totalProducts = data.length;
  const totalPrice = data.reduce((sum, p) => sum + parseFloat(p.price || 0), 0);

  return (
    <div className="max-w-2xl mx-auto p-4 mt-6 bg-gray-100 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Info</h2>
      <p>Total Products: {totalProducts}</p>
      <p>Total Price: ${totalPrice.toFixed(2)}</p>
    </div>
  );
};

export default Info;
