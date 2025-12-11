import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <div className="flex justify-between items-center p-4 bg-gray-100 shadow">
      <Link to="/" className="font-bold text-xl">MyStore</Link>
      <Link to="/cart" className="font-semibold">
        Cart ({cart.length})
      </Link>
    </div>
  );
};

export default Navbar;
