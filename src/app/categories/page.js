


"use client";

import { useState, useEffect } from "react";
import AjouterCategorie from "./AjouterCategorie";
import ModifierCategorie from "./ModifierCategorie";
import ListeCategories from "./ListeCategories";
import { getToken } from "../../services/AuthService";

export default function PageCategories() {
  const [categories, setCategories] = useState([]); // ✅ Toujours initialiser en tableau
  const [selectedCategorie, setSelectedCategorie] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = getToken();

  // 🔹 Charger les catégories depuis l'API
  /**const fetchCategories = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/categories/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      console.log("Categories chargées :", data);
      setCategories(Array.isArray(data) ? data : []); // ✅ sécuriser si data n'est pas un tableau
    } catch (error) {
      console.error("Erreur fetch categories :", error);
    } finally {
      setLoading(false);
    }
  };
**/

const fetchCategories = async () => {
  if (!token) return;
  setLoading(true);
  try {
    const res = await fetch("http://127.0.0.1:8000/api/categories/", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Erreur lors du fetch des catégories");
    }

    const data = await res.json();
    console.log("Toutes les catégories de la base :", data);
    setCategories(Array.isArray(data) ? data : []);
    //setCategories(
  //Array.isArray(data) ? data : data.results || []);

  } catch (error) {
    console.error("Erreur fetch categories :", error);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchCategories();
  }, []);

  // 🔹 Ajouter une catégorie
  const handleAdd = (newCat) => {
    console.log("Nouvelle catégorie ajoutée :", newCat);
    setCategories((prev) => [...(prev || []), newCat]);
  };

  // 🔹 Modifier une catégorie
  const handleUpdate = (updatedCat) => {
    console.log("Catégorie mise à jour :", updatedCat);
    setCategories((prev) =>
      prev.map((cat) => (cat.id === updatedCat.id ? updatedCat : cat))
    );
    setSelectedCategorie(null); // fermer le formulaire de modification
  };

  // 🔹 Supprimer une catégorie
  const handleDelete = async (id) => {
    if (!token) return;
    if (!confirm("Voulez-vous vraiment supprimer cette catégorie ?")) return;

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/categories/${id}/`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        console.log("Catégorie supprimée :", id);
        setCategories((prev) => prev.filter((cat) => cat.id !== id));
      } else {
        const data = await res.json();
        throw new Error(data.detail || "Erreur lors de la suppression");
      }
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // 🔹 Sélectionner une catégorie pour modification
  const handleEdit = (cat) => {
    setSelectedCategorie(cat);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Gestion des catégories</h1>

      {/* 🔹 Formulaire Ajouter */}
      {!selectedCategorie && (
        <AjouterCategorie onAdd={handleAdd} />
      )}

      {/* 🔹 Formulaire Modifier */}
      {selectedCategorie && (
        <ModifierCategorie
          categorie={selectedCategorie}
          onUpdate={handleUpdate}
        />
      )}

      {/* 🔹 Liste des catégories */}
      {loading ? (
        <p>Chargement...</p>
      ) : (
        <ListeCategories
          categories={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
