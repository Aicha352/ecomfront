

"use client";

import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center">
      <img src={product.image} alt={product.name} className="rounded-lg w-full h-48 object-cover" />

      <h2 className="mt-2 font-semibold">{product.name}</h2>
      <p className="text-gray-600">{product.price} FCFA</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-gray-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Ajouter au panier
      </button>
    </div>
  );
}
