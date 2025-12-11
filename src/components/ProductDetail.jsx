import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Product not found");

        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  if (loading)
    return <p className="text-center mt-10 text-xl font-bold">Loading...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-500 font-bold">{error}</p>;

  if (!product) return null;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-lg animate-pulse">
          Added to cart!
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-8">

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.title}
          className="w-full md:w-1/2 h-96 object-contain"
        />

        {/* Product Info */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>

          <p className="text-gray-600 text-lg mb-2">
            Category: <span className="capitalize">{product.category}</span>
          </p>

          <p className="text-2xl font-semibold text-blue-600 mb-4">
            ${Number(product.price).toFixed(2)}
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description}
          </p>

          <button
            onClick={handleAddToCart}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-lg 
                       hover:bg-blue-700 transition active:scale-95"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;

