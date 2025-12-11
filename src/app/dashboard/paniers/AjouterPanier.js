/**"use client";
import { useState, useEffect } from "react";
//import { addPanier, updatePanier } from "../api";
//import {  addPanier, updatePanier } from "../../../services/UserService";
//import { addPanier, updatePanier } from "../../../services/CartService";
import { addPanier, updatePanier } from "../../../services/CartService";

export default function AjouterPanier({ panier, onSaved, onCancel }) {
  const [utilisateur, setUtilisateur] = useState("");
  const [produits, setProduits] = useState("");
  const [total, setTotal] = useState(0);

  // Remplir si mode édition
  useEffect(() => {
    if (panier) {
      setUtilisateur(panier.utilisateur);
      setProduits(panier.produits.map(p => `${p.nom} x${p.quantite}`).join(", "));
      setTotal(panier.total);
    }
  }, [panier]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { utilisateur, produits: produits.split(","), total };

    if (panier) {
      await updatePanier(panier.id, payload);
    } else {
      await addPanier(payload);
    }
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 border rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold">{panier ? "Modifier un Panier" : "Ajouter un Panier"}</h2>
      <input
        type="text"
        placeholder="Nom utilisateur"
        value={utilisateur}
        onChange={(e) => setUtilisateur(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <textarea
        placeholder="Produits (ex: Chaussure x1, Sac x2)"
        value={produits}
        onChange={(e) => setProduits(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <input
        type="number"
        placeholder="Total"
        value={total}
        onChange={(e) => setTotal(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {panier ? "Modifier" : "Ajouter"}
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded">
          Annuler
        </button>
      </div>
    </form>
  );
}
**/

"use client";
import React, { useState } from "react";
import { addPanier } from "../../../services/CartService";

export default function AjouterPanier({ product, onAdded }) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    setLoading(true);
    try {
      await addPanier({ id: product.id, quantity });
      if (onAdded) onAdded();
      alert("Produit ajouté au panier ✅");
    } catch (error) {
      console.error("Erreur ajout panier", error);
      alert("Erreur lors de l'ajout du panier ❌");
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-4">
      <div>
        <label className="mr-2">Quantité :</label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="border rounded px-2 py-1 w-16"
        />
      </div>

      <button
        onClick={handleAdd}
        disabled={loading}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        {loading ? "Ajout..." : "Ajouter au panier"}
      </button>
    </div>
  );
}
