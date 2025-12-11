

"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { getProduct } from "../../../services/ProductService";
//import { useCart } from "../../../context/CartContext";
//import { useCart } from "../context/cartcontext";
import { useCart } from "../../../context/CartContext";


export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart, cart } = useCart();
  const [produit, setProduit] = useState(null);
  const [quantite, setQuantite] = useState(1);

  // 🔹 Charger le produit
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProduct(id);
        console.log(" Produit chargé :", data);
        setProduit(data);
      } catch (error) {
        console.error("❌ Erreur récupération produit :", error);
      }
    };
    if (id) fetchData();
  }, [id]);

  if (!produit) return <p className="p-6">Chargement du produit... ⏳</p>;

  const incrementer = () => setQuantite(prev => prev + 1);
  const decrementer = () => setQuantite(prev => (prev > 1 ? prev - 1 : 1));

  // 🔹 Ajouter au panier
  const handleAjouterPanier = async () => {
    try {
      console.log(` Ajout au panier : ${produit.name} x${quantite}`);
      addToCart({ ...produit, quantity: quantite });
      console.log("🧮 Panier actuel :", cart);
      alert(" Produit ajouté au panier !");
    } catch (error) {
      console.error("❌ Erreur ajout panier :", error);
    }
  };

  // 🔹 Redirection vers CheckoutPage
  const handlePaiement = () => {
    if (cart.length === 0) {
      alert("🛒 Votre panier est vide !");
      console.log("❌ Tentative de paiement avec un panier vide");
      return;
    }

    console.log("🛒 Panier avant redirection vers checkout :", cart);
    router.push("/checkout"); // 🔹 Redirige vers la page Checkout
    console.log("➡️ Redirection vers /checkout");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-2xl shadow-md">
      <img
        src={produit.image}
        alt={produit.name}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />

      <h1 className="text-2xl font-bold mb-2">{produit.name}</h1>
      <p className="text-gray-700 mb-4">{produit.description}</p>
      <p className="text-gray-700 mb-4">Stock: {produit.stock_quantity}</p>
      <p className="text-lg font-semibold text-green-600 mb-4">
        {produit.price?.toLocaleString()} FCFA
      </p>

      <div className="flex items-center gap-4 my-4">
        <button onClick={decrementer} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">-</button>
        <span className="font-bold text-lg">{quantite}</span>
        <button onClick={incrementer} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">+</button>
      </div>

      <p className="text-lg font-semibold mb-4">
        Total : {(produit.price * quantite).toLocaleString()} FCFA
      </p>

      <div className="flex gap-4 mt-6">
        <button
          onClick={handleAjouterPanier}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
        >
           Ajouter au Panier
        </button>

        <button
          onClick={handlePaiement}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
           Procéder au Paiement
        </button>
      </div>
    </div>
  );
}
