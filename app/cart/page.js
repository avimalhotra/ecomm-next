"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold">Cart</h1>
      {cart.map((item, i) => (
        <div key={i} className="p-2 mt-2">
          {item.name} - ${item.price}
        </div>
      ))}
    </div>
  );
}