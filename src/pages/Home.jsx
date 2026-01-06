import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="text-center bg-indigo-600 text-white p-12 rounded-xl">
      <h2 className="text-4xl font-bold">Welcome to ShopHub</h2>
      <p className="mt-4">Best products at best prices</p>
      <button
        onClick={() => navigate("/products")}
        className="mt-6 bg-white text-indigo-600 px-6 py-3 rounded"
      >
        Shop Now
      </button>
    </div>
  );
}
