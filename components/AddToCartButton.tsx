"use client";

import { useState } from "react";

export default function AddToCartButton({ product }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    setAdded(true);
  };

  return (
    <button onClick={handleAdd} className="bg-green-500 text-white px-4 py-2 mt-3">
      {added ? "Added" : "Add to Cart"}
    </button>
  );
}