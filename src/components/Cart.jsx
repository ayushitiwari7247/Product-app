// src/components/Cart.jsx
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() { // <-- Add default export here
  const { cart, increaseQty, decreaseQty, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {cart.length === 0 && (
        <p className="text-gray-600 text-lg">Your cart is empty.</p>
      )}

      {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center border-b py-4">
          <div className="flex items-center gap-4">
            <img src={item.image} alt={item.title} className="h-16 w-16 object-contain" />
            <div>
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-sm text-gray-700">${item.price}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="px-2 py-1 bg-gray-300 rounded" onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button className="px-2 py-1 bg-gray-300 rounded" onClick={() => increaseQty(item.id)}>+</button>
          </div>

          <p className="font-semibold w-20 text-right">${(item.price * item.quantity).toFixed(2)}</p>

          <button className="text-red-500 hover:underline" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="mt-6 text-right">
          <h2 className="text-xl font-bold mb-4">Total: ${totalPrice.toFixed(2)}</h2>
          <button
            onClick={() => navigate("/checkout")}
            className="bg-green-600 text-white px-5 py-2 rounded text-lg hover:bg-green-700 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}





