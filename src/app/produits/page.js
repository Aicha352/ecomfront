"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getToken } from "../../services/AuthService";

import { Eye } from "lucide-react";

export default function ProduitsUserPage() {
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_PRODUITS = "http://127.0.0.1:8000/api/products/";
  const API_CATEGORIES = "http://127.0.0.1:8000/api/categories/";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = getToken();
        if (!token) throw new Error("Connecte-toi pour accéder aux produits");

        const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

        const resProduits = await fetch(API_PRODUITS, { headers });
        if (!resProduits.ok) throw new Error("Impossible de charger les produits");
        const dataProduits = await resProduits.json();

        const resCategories = await fetch(API_CATEGORIES, { headers });
        if (!resCategories.ok) throw new Error("Impossible de charger les catégories");
        const dataCategories = await resCategories.json();

        console.log("=== DEBUG PRODUITS ===");
console.log(produits); // risque d'être vide car setState est async
console.log("DATA PRODUITS REÇUS :", dataProduits);
console.log("DATA CATÉGORIES REÇUES :", dataCategories);

if (Array.isArray(dataProduits.results)) {
  dataProduits.results.forEach((p) => {
    console.log("Produit :", {
      id: p.id,
      name: p.name,
      category: p.category,
      categoryId: p.category?.id,
      categoryName: p.category?.name,
    });
  });
}


        setProduits(Array.isArray(dataProduits.results) ? dataProduits.results : []);
        setCategories(Array.isArray(dataCategories.results) ? dataCategories.results : []);

        console.log("Produits bruts:", dataProduits.results);
        console.log("Catégories brutes:", dataCategories.results);
      } catch (err) {
        console.error("Erreur fetch :", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🔍 Filtrage dynamique par nom et catégorie
 const produitsFiltres = produits.filter((produit) => {
  const matchNom = produit.name.toLowerCase().includes(searchTerm.toLowerCase());
  const matchCat =
    !selectedCategory ||
    produit.category === Number(selectedCategory) || // Cas où category est un ID (nombre)
    produit.category?.id === Number(selectedCategory); // Cas où category est un objet
  return matchNom && matchCat;
});


  if (loading) return <p className="p-6">Chargement des produits...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Nos Produits</h1>

      {/* 🔹 Filtres */}
      <div className="flex flex-wrap gap-3 mb-6">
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
            setSearchTerm("");
            setSelectedCategory("");
          }}
          className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
        >
          Réinitialiser
        </button>
      </div>

      {/* 🔹 Liste produits */}
      {produitsFiltres.length === 0 ? (
        <p>Aucun produit trouvé</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {produitsFiltres.map((produit) => (
            <div
              key={produit.id}
              className="border rounded-lg shadow-sm hover:shadow-md p-4 transition border-gray-200"
            >
              <img
                src={produit.image_url || "/images/default.jpg"}
                alt={produit.name}
                className="h-48 w-full object-cover rounded mb-3"
                onError={(e) => (e.currentTarget.src = "/images/default.jpg")}
              />
              <h2 className="text-lg font-semibold">{produit.name}</h2>
              <p className="text-green-600 font-bold">
                {produit.price?.toLocaleString()} FCFA
              </p>
             <p className="text-gray-600 text-sm">
  {categories.find((cat) => cat.id === produit.category)?.name || "Non catégorisé"}
</p>

              <p className="text-gray-600 text-sm">{produit.stock_quantity}</p>
            <Link
  href={`/produits/${produit.id}`}
  className="flex items-center justify-center mt-2 w-36 bg-gray-400 text-white py-2 rounded hover:bg-blue-800 transition"
  title="Voir les détails"
>
  <Eye className="w-5 h-5" />
</Link>


            </div>
          ))}
        </div>
      )}
    </div>
  );
}
