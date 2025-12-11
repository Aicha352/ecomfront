
"use client";
import { useState } from "react";
import { getToken } from "../../services/AuthService";

export default function AjouterCategorie({ onAdd }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("📤 Tentative d'ajout de catégorie...");
    console.log("Nom:", name);
    console.log("Description:", description);
    console.log("Actif:", isActive);

    if (!name || !description) {
      alert("Remplis tous les champs 😅");
      return;
    }

    const token = getToken();
    console.log("Token récupéré :", token);

    if (!token) {
      alert("Utilisateur non connecté");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("is_active", isActive);

      console.log("FormData prête à être envoyée :", [...formData.entries()]);

      const res = await fetch("http://127.0.0.1:8000/api/categories/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      console.log("Réponse serveur brute :", data);

      if (!res.ok) {
        console.error("Erreur serveur :", data);
        throw new Error(data.detail || "Erreur lors de l'ajout de la catégorie");
      }

      console.log("✅ Catégorie ajoutée avec succès :", data);
      onAdd(data);

      setName("");
      setDescription("");
      setIsActive(true);
    } catch (error) {
      console.error("❌ Erreur catch :", error);
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <input
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2"
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        Actif
      </label>
      <button type="submit" className="bg-green-500 text-white p-2 rounded">
        Ajouter
      </button>
    </form>
  );
}
