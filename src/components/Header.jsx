import { Link } from "react-router-dom";
import { ShoppingCart, Package } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cart, setShowCart } = useCart();

  const count = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Package className="text-indigo-600" />
          <h1 className="font-bold text-xl">ShopHub</h1>
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>

          <button
            onClick={() => setShowCart(true)}
            className="relative"
          >
            <ShoppingCart />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full px-2">
                {count}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
