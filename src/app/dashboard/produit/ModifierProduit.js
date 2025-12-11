/*"use client";

import { useState } from "react";
import { getToken } from "../../../services/AuthService";

export default function ModifierProduit({ produit, onUpdate }) {
  const [name, setName] = useState(produit.name);
  const [price, setPrice] = useState(produit.price);
  const [stock, setStock] = useState(produit.stock_quantity);
  const [image, setImage] = useState(produit.image);


  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = getToken();
    if (!token) {
      alert("Utilisateur non connecté");
      return;
    }

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/products/${produit.id}/`, {
       
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          price: parseFloat(price),
          stock_quantity: parseInt(stock),
          image:  image, // 👈 le vrai fichier ici
        }),
      });

      if (!res.ok) throw new Error("Erreur lors de la modification");

      const data = await res.json();
      onUpdate(data);
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <input value={name} onChange={(e) => setName(e.target.value)} className="border p-2" />
      <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" step="0.01" className="border p-2" />
      <input value={stock} onChange={(e) => setStock(e.target.value)} type="number" className="border p-2" />
      <button type="submit" className="bg-yellow-500 text-white p-2 rounded">
        Sauvegarder
      </button>
    </form>
  );
}
**/



"use client";
import { useState } from "react";
import { getToken } from "../../../services/AuthService";

export default function ModifierProduit({ produit, onUpdate }) {
  const [name, setName] = useState(produit.name);
  const [price, setPrice] = useState(produit.price);
  const [stock, setStock] = useState(produit.stock_quantity);
  const [image, setImage] = useState(null);

  const BASE_URL = "http://127.0.0.1:8000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = getToken();

    if (!token) {
      alert("Utilisateur non connecté");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", parseFloat(price));
    formData.append("stock_quantity", parseInt(stock));
    if (image) {
      formData.append("image", image);
    }

    try {
      const res = await fetch(`${BASE_URL}/api/products/${produit.id}/`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) throw new Error("Erreur lors de la modification");
      const data = await res.json();
      onUpdate(data);
      alert("✅ Produit modifié avec succès !");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 p-4 border rounded-md shadow-sm bg-white"
    >
      <label className="font-semibold">Nom du produit</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded"
      />

      <label className="font-semibold">Prix (FCFA)</label>
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        type="number"
        step="0.01"
        className="border p-2 rounded"
      />

      <label className="font-semibold">Stock</label>
      <input
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        type="number"
        className="border p-2 rounded"
      />

      {/* ✅ Champ d'image avec aperçu */}
      <label className="font-semibold">Image</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        className="border p-2 rounded"
      />

      {/* ✅ Aperçu de l'image actuelle */}
      {produit.image && (
        <div className="mt-2">
          <p className="text-sm text-gray-500">Image actuelle :</p>
          <img
            src={`${BASE_URL}${produit.image}`}
            alt={produit.name}
            className="w-24 h-24 object-cover rounded shadow mt-1"
          />
        </div>
      )}

      <button
        type="submit"
        className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 transition"
      >
        Sauvegarder
      </button>
    </form>
  );
}
