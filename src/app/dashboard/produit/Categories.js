"use client";
import React, { useEffect, useState } from "react";
import { getCategories } from "../services/CategoryService";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error("Erreur :", err);
        setError("Impossible de charger les catégories 😢");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <p>Chargement des catégories...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📂 Catégories disponibles</h1>

      {categories.length === 0 ? (
        <p>Aucune catégorie trouvée.</p>
      ) : (
        <ul className="list-disc list-inside space-y-2">
          {categories.map((cat) => (
            <li key={cat.id} className="font-medium text-gray-700">
              {cat.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
