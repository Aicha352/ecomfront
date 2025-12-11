"use client";
import { useEffect, useState } from "react";
//import { getPaniers } from "../api";
import ListePaniers from "./ListePaniers";
import AjouterPanier from "./AjouterPanier";
import DetailsPanier from "./DetailsPanier";

export default function PaniersPage() {
  const [paniers, setPaniers] = useState([]);
  const [editingPanier, setEditingPanier] = useState(null); // mode édition
  const [showForm, setShowForm] = useState(false); // afficher/cacher formulaire

  // Charger la liste au démarrage
  const fetchPaniers = async () => {
    const data = await getPaniers();
    setPaniers(data);
  };

  useEffect(() => {
    fetchPaniers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des paniers 🛒</h1>

      {/* Bouton Ajouter */}
      {!showForm && (
        <button
          onClick={() => {
            setEditingPanier(null);
            setShowForm(true);
          }}
          className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
        >
          ➕ Details 
        </button>
      )}

      {/* Formulaire */}
      {showForm && (
        <AjouterPanier
          panier={editingPanier}
          onSaved={() => {
            setShowForm(false);
            fetchPaniers();
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Liste */}
      <ListePaniers
        paniers={paniers}
        onDeleted={fetchPaniers}
        onEdit={(p) => {
          setEditingPanier(p);
          setShowForm(true);
        }}
      />

      {/* Liste */}
      <DetailsPanier
      />
    </div>
  );
}
