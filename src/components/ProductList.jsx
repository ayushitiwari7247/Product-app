import React, { useEffect, useState, useMemo } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const [displayData, setDisplayData] = useState([]); // 👈 infinite list
  const [loading, setLoading] = useState(true);

  // 👇 How many items show at once
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        setProducts(data);
        setFiltered(data);
        setDisplayData(data.slice(0, limit)); // start with few

        const uniqueCats = ["All", ...new Set(data.map(x => x.category))];
        setCategories(uniqueCats);

      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filtering
  useMemo(() => {
    let updated = [...products];

    if (selectedCategory !== "All") {
      updated = updated.filter(item => item.category === selectedCategory);
    }

    updated = updated.filter(item =>
      item.title.toLowerCase().includes(searchText.toLowerCase())
    );

    setFiltered(updated);

    // reset infinite scroll on filter change
    setDisplayData(updated.slice(0, limit));

  }, [searchText, selectedCategory, products]);

  // 👇 Infinite scroll — BUT repeats products again & again
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 100 >=
        document.documentElement.scrollHeight
      ) {
        setDisplayData(prev => [
          ...prev,
          ...filtered.slice(0, 10) // repeat first 10 items
        ]);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [filtered]);

  if (loading)
    return <p className="text-center mt-10 text-xl">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto">

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search product..."
          className="border p-2 rounded w-full md:w-1/2"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          className="border p-2 rounded w-full md:w-1/4"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Infinite Loop Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {displayData.map((item, index) => (
          <div
            key={index + "-" + item.id}
            className="bg-white rounded shadow p-4 hover:shadow-lg transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-48 w-full object-contain mb-4 cursor-pointer"
              onClick={() => navigate(`/products/${item.id}`)}
            />

            <h2
              className="font-bold text-lg cursor-pointer"
              onClick={() => navigate(`/products/${item.id}`)}
            >
              {item.title}
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              {item.description.substring(0, 70)}...
            </p>

            <p className="font-bold text-xl mt-3">₹ {item.price}</p>

            <button
              onClick={() => {
                addToCart(item);
                navigate("/cart");
              }}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <p className="text-center mt-6 text-gray-500">Scrolling…</p>
    </div>
  );
};

export default ProductList;
