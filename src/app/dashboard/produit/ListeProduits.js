/**"use client";

export default function ListeProduits({ produits, onDelete }) {
  return (
    <div className="space-y-2 mt-6">
      {produits.map((p) => (
        <div key={p.id} className="p-4 border rounded-lg flex justify-between">
          <div>
            <p className="font-semibold">{p.nom}</p>
            <p className="text-sm text-gray-600">{p.prix} FCFA</p>
          </div>
          <button
            onClick={() => onDelete(p.id)}
            className="text-red-600 hover:underline"
          >
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
}
**/

/** 
"use client";
import React, { useEffect, useState } from "react";
import { getProduits } from "../services/ProductService";

export default function ListeProduits() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      const data = await getProduits();
      setProduits(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Liste des Produits</h1>
      <ul>
        {produits.map((produit) => (
          <li key={produit.id}>
            {produit.name} - {produit.price} FCFA
          </li>
        ))}
      </ul>
    </div>
  );
}
**/
/** 
"use client";
import React, { useEffect, useState } from "react";
//import { getProduits, deleteProduit } from "../services/ProductService";
import { getProduct, deleteProduct } from "../../../services/ProductService";

export default function ListeProduits() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    const data = await getProduct();
    setProduits(data);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProduits(produits.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Liste des produits</h2>
      <ul>
        {produits.map((produit) => (
          <li key={produit.id} className="mb-3">
            {produit.name} - {produit.price} FCFA
            <button onClick={() => handleDelete(produit.id)} className="ml-2 text-red-500">Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
**/
/** 
"use client";
import React, { useEffect, useState } from "react";
import { getProduits, deleteProduit } from "../../../services/ProductService";

export default function ListeProduits() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      const data = await getProduits();
      setProduits(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Voulez-vous vraiment supprimer ce produit ?")) {
      try {
        await deleteProduit(id);
        fetchProduits();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Liste des Produits</h1>
      <ul>
        {produits.map((produit) => (
          <li key={produit.id} className="flex justify-between p-2 border-b">
            <span>{produit.name} - {produit.price} FCFA</span>
            <button
              onClick={() => handleDelete(produit.id)}
              className="bg-red-500 text-white px-2 rounded"
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
**/
/*
"use client";

export default function ListeProduits({ produits, onDelete, onEdit, onView }) {
    const BASE_URL = "http://127.0.0.1:8000"; // 👈 ton backend Django (change si besoin)

  return (
    <table className="border w-full">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">ID</th>
          <th className="border p-2">Nom</th>
          <th className="border p-2">Prix</th>
          <th className="border p-2">Stock</th>
          <th className="border p-2">Image</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        
        {produits.map((p) => (
          <tr key={p.id}>
            <td className="border p-2">{p.id}</td>
            <td className="border p-2">{p.name}</td>
            <td className="border p-2">{p.price} €</td>
            <td className="border p-2">{p.stock_quantity}</td>
            {/* ✅ Affichage de l'image */
          /*}
            <td className="border p-2 text-center">
              {p.image ? (
                <img
                  src={`${BASE_URL}${p.image}`} // 🔥 construit l’URL complète
                  alt={p.name}
                  className="w-16 h-16 object-cover rounded-md mx-auto shadow-sm"
                />
              ) : (
                <span className="text-gray-400 italic">Aucune</span>
              )}
            </td>

            <td className="border p-2 flex gap-2">
              <button
                className="bg-blue-500 text-white px-2 rounded"
                onClick={() => onView(p)}
              >
                Détails
              </button>
              <button
                className="bg-yellow-500 text-white px-2 rounded"
                onClick={() => onEdit(p)}
              >
                Modifier
              </button>
              <button
                className="bg-red-500 text-white px-2 rounded"
                onClick={() => onDelete(p.id)}
              >
                Supprimer
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

**/

"use client";
import { useState, useEffect } from "react";
import { getToken } from "../../../services/AuthService";
import { getCategories } from "../../../services/CategoryService";



export default function ListeProduits({ produits, onDelete, onEdit, onView }) {
  const [filteredProduits, setFilteredProduits] = useState(produits);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const token = getToken();

  // 🔹 Charger toutes les catégories
  useEffect(() => {
    const fetchCategories = async () => {
      if (!token) return;
      try {
        const res = await fetch("http://127.0.0.1:8000/api/categories/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setCategories(Array.isArray(data.results) ? data.results : []);
      } catch (error) {
        console.error("Erreur lors du chargement des catégories :", error);
      }
    };
    fetchCategories();
  }, [token]);



  // 🔹 Mettre à jour la liste affichée selon recherche / catégorie
  useEffect(() => {
    let filtered = produits;

    if (selectedCategory) {
      filtered = filtered.filter(
        (p) => p.category && p.category.id === parseInt(selectedCategory)
      );
    }

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProduits(filtered);
  }, [produits, selectedCategory, searchTerm]);

  if (!produits || produits.length === 0) {
    return <p>Aucun produit disponible.</p>;
  }

  return (
    <div>
      {/* 🔍 Filtres de recherche */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-64"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">-- Toutes les catégories --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            setSelectedCategory("");
            setSearchTerm("");
          }}
          className="bg-gray-300 px-3 py-2 rounded hover:bg-gray-400"
        >
          Réinitialiser
        </button>
      </div>

      {/* 🧾 Tableau des produits */}
      
        <table className="w-full text-sm border border-blue-400">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="border p-2">Image</th>
            <th className="border p-2">Nom</th>
            <th className="border p-2">Prix</th>
            <th className="border p-2">Stock</th>
            <th className="border p-2">Catégorie</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProduits.map((prod) => (
            <tr key={prod.id} className="hover:bg-gray-50">
              <td className="border p-2 w-20">
                


         

<img
  src={prod.image_url ? prod.image_url : "/images/default.jpg"}
  alt={prod.name}
  className="w-12 h-12 object-cover rounded"
  onError={(e) => e.currentTarget.src = "/images/default.jpg"}
/>


              </td>
              <td className="border p-2">{prod.name}</td>
              <td className="border p-2">{prod.price} FCFA</td>
              <td className="border p-2 text-center">{prod.stock_quantity}</td>
              <td className="border p-2">
  <p className="font-medium">
    {prod.category?.name || 
     categories.find((cat) => cat.id === prod.category)?.name || 
     "Non catégorisé"}
  </p>

 
</td>

              
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => onView(prod)}
                  className="bg-gray-400 text-white px-2 rounded"
                >
                  👁 Voir
                </button>
                <button
                  onClick={() => onEdit(prod)}
                  className="bg-blue-500 text-white px-2 rounded"
                >
                  ✏ Modifier
                </button>
                <button
                  onClick={() => onDelete(prod.id)}
                  className="bg-red-500 text-white px-2 rounded"
                >
                  🗑 Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
