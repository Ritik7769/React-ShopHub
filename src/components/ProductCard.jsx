import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg">
      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-indigo-600 font-bold">${product.price}</p>
        <button
          onClick={() => addToCart(product)}
          className="mt-2 flex items-center gap-1 bg-indigo-600 text-white px-4 py-2 rounded"
        >
          <Plus size={16} /> Add
        </button>
      </div>
    </div>
  );
}
