import { X, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartSidebar() {
  const {
    cart,
    showCart,
    setShowCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const total = cart.reduce(
    (s, i) => s + i.price * i.quantity,
    0
  );

  return (
    <>
      {showCart && (
        <div
          className="fixed inset-0 bg-black/40"
          onClick={() => setShowCart(false)}
        />
      )}

      <div
        className={`fixed right-0 top-0 h-full w-96 bg-white shadow-xl transform transition ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 border-b flex justify-between">
          <h2 className="font-bold">Cart</h2>
          <X onClick={() => setShowCart(false)} />
        </div>

        <div className="p-4 space-y-4">
          {cart.map((i) => (
            <div key={i.id} className="flex gap-3">
              <img src={i.image} className="w-16 h-16" />
              <div className="flex-1">
                <h4>{i.name}</h4>
                <p>${i.price}</p>
                <div className="flex gap-2">
                  <Minus onClick={() => updateQuantity(i.id, -1)} />
                  {i.quantity}
                  <Plus onClick={() => updateQuantity(i.id, 1)} />
                  <X onClick={() => removeFromCart(i.id)} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t font-bold">
          Total: ${total.toFixed(2)}
        </div>
      </div>
    </>
  );
}
