/**"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const produits = [
  {
    id: 1,
    name: "Pagne Wax",
    price: 5000,
    image: "/images/pagne.jpg",
    description: "Pagne africain de haute qualité, doux et coloré."
  },
  {
    id: 2,
    name: "Robe élégante",
    price: 12000,
    image: "/images/robe.jpg",
    description: "Robe chic et légère, parfaite pour toutes occasions."
  },
  {
    id: 3,
    name: "Sac à main",
    price: 8000,
    image: "/images/sac.jpg",
    description: "Sac à main élégant pour toutes occasions."
  }
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [produit, setProduit] = useState(null);
  const [modePaiement, setModePaiement] = useState("");

  useEffect(() => {
    const found = produits.find((p) => p.id === Number(id));
    setProduit(found);
  }, [id]);

  if (!produit) return <p className="p-6">Produit introuvable 😢</p>;

  const handlePaiement = () => {
    alert(`Paiement en cours pour ${produit.name} via ${modePaiement}`);
    // Ici tu peux rediriger vers une page de paiement ou appeler ton API Ligdicash
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Bouton Retour */
    /** }
      <button
        onClick={() => router.back()}
        className="text-blue-600 underline mb-4"
      >
        ← Retour
      </button>

      {/* Détails du produit */
    /** }
      <div className="bg-white rounded-xl shadow-lg p-6">
        <img
          src={produit.image}
          alt={produit.name}
          className="w-full h-64 object-cover rounded-lg mb-4"
        />
        <h1 className="text-2xl font-bold mb-2">{produit.name}</h1>
        <p className="text-gray-600 mb-4">{produit.description}</p>
        <p className="text-lg font-semibold text-green-600 mb-4">
          💰 {produit.price.toLocaleString()} FCFA
        </p>

        {/* Choix mode de paiement */
      /** }
        <label className="block mb-2 font-semibold">
          Choisir un mode de paiement :
        </label>
        <select
          value={modePaiement}
          onChange={(e) => setModePaiement(e.target.value)}
          className="border p-2 rounded mb-4 w-full"
        >
          <option value="">-- Sélectionner --</option>
          <option value="Ligdicash">Ligdicash</option>
          <option value="Carte bancaire">Carte bancaire</option>
          <option value="Paiement à la livraison">Paiement à la livraison</option>
        </select>

        {/* Bouton paiement */
      /** }
        <button
          onClick={handlePaiement}
          disabled={!modePaiement}
          className={`px-4 py-2 rounded text-white ${
            modePaiement ? "bg-green-600 hover:bg-green-700" : "bg-gray-400"
          }`}
        >
          🛒 Payer maintenant
        </button>
      </div>
    </div>
  );
}**/
/** 
"use client";
import React, { useState } from "react";
import AjouterProduit from "./AjouterProduit";
import ListeProduits from "./ListeProduits";

export default function ProduitsPage() {
  const [produits, setProduits] = useState([]);

  const handleAddProduit = (produit) => {
    setProduits((prev) => [...prev, produit]);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des Produits</h1>
      <AjouterProduit onAdd={handleAddProduit} />
      <ListeProduits />
    </div>
  );
}
**/

/** 
"use client";
import { useState, useEffect } from "react";
import ListeProduits from "./ListeProduits";
import AjouterProduit from "./AjouterProduit";
import { getProducts, deleteProduct, updateProduct } from "../../../services/ProductService";

export default function ProduitsPage() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      const data = await getProducts();
      setProduits(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddProduit = (nouveauProduit) => {
    setProduits((prev) => [...prev, nouveauProduit]);
  };

  const handleDeleteProduit = async (id) => {
    try {
      await deleteProduct(id);
      setProduits((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditProduit = async (produit) => {
    const name = prompt("Nouveau nom :", produit.name);
    const description = prompt("Nouvelle description :", produit.description);
    const price = prompt("Nouveau prix :", produit.price);
    const stock_quantity = prompt("Nouveau stock :", produit.stock_quantity);

    if (!name || !description || !price || !stock_quantity) return;

    try {
      const updated = await updateProduct(produit.id, { name, description, price, stock_quantity });
      setProduits((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des Produits 📦</h1>
      <AjouterProduit onAdd={handleAddProduit} />
      <ListeProduits produits={produits} onEdit={handleEditProduit} onDelete={handleDeleteProduit} />
    </div>
  );
}
**/
/** 
"use client";

import { useState, useEffect } from "react";
import { getToken } from "../../../services/AuthService";
import ListerProduits from "./ListerProduits";

export default function ProduitsPage() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "http://127.0.0.1:8000/api/products/";

  const fetchProduits = async () => {
    try {
      const token = getToken();
      if (!token) throw new Error("Utilisateur non connecté");

      const res = await fetch(API_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error(`Erreur ${res.status} : ${res.statusText}`);

      const data = await res.json();
      setProduits(Array.isArray(data) ? data : data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduits();
  }, []);

  if (loading) return <p>Chargement des produits...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des Produits</h1>
      <ListerProduits produits={produits} />
    </div>
  );
}

**/


"use client";

import { useState, useEffect } from "react";
import { getToken } from "../../../services/AuthService";
import ListeProduits from "./ListeProduits";
import AjouterProduit from "./AjouterProduit";
import ModifierProduit from "./ModifierProduit";
import DetailsProduit from "./DetailsProduit";
import { Button } from "../../../components/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../../components/dialog";

export default function ProduitsPage() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // États modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduit, setEditingProduit] = useState(null);
  const [detailsProduit, setDetailsProduit] = useState(null);

  const API_URL = "http://127.0.0.1:8000/api/products/";

  const fetchProduits = async () => {
    try {
      const token = getToken();
      if (!token) throw new Error("Utilisateur non connecté");

      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error(`Erreur ${res.status}`);

      const data = await res.json();
      setProduits(Array.isArray(data) ? data : data.results);

      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  /**const fetchProduits = async () => {
  try {
    const token = getToken();
    if (!token) throw new Error("Utilisateur non connecté");

    const res = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error(`Erreur ${res.status}`);

    // ← Ici tu mets le console.log + setProduits
    const data = await res.json();
    console.log("Réponse API produits :", data); // pour voir ce que retourne ton API
    setProduits(Array.isArray(data) ? data : data.results || []);

  } catch (err) {
    console.error("Erreur fetch produits :", err);
    setError(err.message);
  } finally {
    setLoading(false); // toujours dans le finally
  }
};**/

  useEffect(() => {
    fetchProduits();
  }, []);

  // ➕ Ajouter produit
  const handleAddProduit = (nouveauProduit) => {
    setProduits((prev) => [...prev, nouveauProduit]);
    setShowAddModal(false);
  };

  // 🗑️ Supprimer produit
  const handleDeleteProduit = async (id) => {
    const token = getToken();
    if (!token) return alert("Utilisateur non connecté");

    try {
      const res = await fetch(`${API_URL}${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erreur lors de la suppression");
      setProduits((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // ✏️ Modifier produit
  const handleUpdateProduit = (updatedProduit) => {
    setProduits((prev) =>
      prev.map((p) => (p.id === updatedProduit.id ? updatedProduit : p))
    );
    setEditingProduit(null);
  };

  if (loading) return <p>Chargement des produits...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold"> Gestion des Produits</h1>
        <Button onClick={() => setShowAddModal(true)}> Ajouter un produit</Button>
      </div>

      <ListeProduits
        produits={produits}
        onDelete={handleDeleteProduit}
        onEdit={setEditingProduit}
        onView={setDetailsProduit}
      />

      {/* ➕ MODALE AJOUT */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Ajouter un nouveau produit</DialogTitle>
          </DialogHeader>
          <AjouterProduit onAdd={handleAddProduit} />
        </DialogContent>
      </Dialog>

      {/* ✏️ MODALE MODIFICATION */}
      <Dialog open={!!editingProduit} onOpenChange={() => setEditingProduit(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Modifier le produit</DialogTitle>
          </DialogHeader>
          {editingProduit && (
            <ModifierProduit produit={editingProduit} onUpdate={handleUpdateProduit} />
          )}
        </DialogContent>
      </Dialog>

      {/* 👁️ MODALE DETAILS */}
      <Dialog open={!!detailsProduit} onOpenChange={() => setDetailsProduit(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Détails du produit</DialogTitle>
          </DialogHeader>
          {detailsProduit && (
            <DetailsProduit produit={detailsProduit} onClose={() => setDetailsProduit(null)} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
