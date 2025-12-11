


// src/app/cart/page.js
"use client";

import React, { useState, useEffect } from "react";
//import { useCart } from "../../context/CartContext";
//import { useCart } from "../context/cartcontext";
//import { useCart } from "../context/CartContext";
import { useCart } from "../../context/CartContext";

import { useAuth } from "../../context/AuthContext";
import { createOrder } from "../../services/OrderService";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, updateQuantity } = useCart();
  const { user, token } = useAuth();
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const total = cart.reduce(
      (sum, item) => sum + item.quantity * parseFloat(item.price),
      0
    );
    setTotalAmount(total);
  }, [cart]);

  if (cart.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-600">
        <p className="text-xl mb-4">Votre panier est vide 😅</p>
        <span className="text-sm text-gray-400">Ajoutez des produits pour commencer !</span>
      </div>
    );

  const handleCheckout = async () => {
    if (!user || !token) {
      setError("Vous devez être connecté pour passer la commande.");
      return;
    }

    const orderProducts = cart.map((item) => ({
      product: item.id,
      quantity: item.quantity,
    }));

    const orderData = {
      order: {
        user: user.id,
        order_products: orderProducts,
        total_amount: totalAmount,
      },
      amount: totalAmount,
      payment_method: "credit_card",
      status: "pending",
    };

    setLoading(true);
    setError(null);

    try {
      const result = await createOrder(orderData);
      console.log("✅ Commande créée :", result);
      clearCart();
      alert("✅ Commande réussie !");
    } catch (err) {
      console.error("❌ Erreur lors du paiement :", err.response?.data || err.message);
      setError(err.response?.data?.detail || "Erreur lors du paiement.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (id, newQty) => {
    if (newQty < 1) return;
    updateQuantity(id, newQty);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">🛒 Mon Panier</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 border rounded-lg shadow-sm hover:shadow-md transition"
          >
            <div className="flex flex-col">
              <p className="font-semibold text-lg">{item.name}</p>
              <p className="text-gray-600">
                {item.price.toLocaleString()} FCFA
              </p>
              <div className="flex items-center mt-2 gap-2">
                <button
                  className="bg-gray-300 px-2 rounded"
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className="bg-gray-300 px-2 rounded"
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xl font-bold">Total : {totalAmount.toLocaleString()} FCFA</p>
        {error && <p className="text-red-500">{error}</p>}
        <button
          onClick={handleCheckout}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "Traitement..." : "Procéder au paiement 💳"}
        </button>
        <button
          onClick={clearCart}
          className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-2 rounded-lg transition"
        >
          Vider le panier
        </button>
      </div>
    </div>
  );
}
