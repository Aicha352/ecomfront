"use client";
import { useState } from "react";
import { getToken } from "../../services/AuthService";

export default function ModifierCategorie({ categorie, onUpdate }) {
  const [name, setName] = useState(categorie.name);
  const [description, setDescription] = useState(categorie.description);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = getToken();

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/categories/${categorie.id}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name, description }),
        }
      );

      if (!res.ok) throw new Error("Erreur lors de la mise à jour");
      const data = await res.json();
      onUpdate(data);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-2 border mt-4">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
      />
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2"
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Sauvegarder
      </button>
    </form>
  );
}
