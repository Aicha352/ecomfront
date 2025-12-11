/**"use client";
import { useState, useEffect } from "react";
import { addCommande, updateCommande } from "../api";

export default function DetailsCommande({ commande, onSaved, onCancel }) {
  const [panier, setPanier] = useState("");
  const [statut, setStatut] = useState("en_attente");

  useEffect(() => {
    if (commande) {
      setPanier(commande.panier);
      setStatut(commande.statut);
    }
  }, [commande]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { panier, statut };

    if (commande) {
      await updateCommande(commande.id, payload);
    } else {
      await addCommande(payload);
    }
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 border rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold">{commande ? "Modifier une Commande" : "Ajouter une Commande"}</h2>
      <input
        type="text"
        placeholder="ID Panier"
        value={panier}
        onChange={(e) => setPanier(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <select
        value={statut}
        onChange={(e) => setStatut(e.target.value)}
        className="border p-2 w-full rounded"
      >
        <option value="en_attente">En attente</option>
        <option value="validee">Validée</option>
        <option value="livree">Livrée</option>
      </select>
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {commande ? "Modifier" : "Ajouter"}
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
import React, { useEffect, useState } from "react";
import { getCommande } from "../services/OrderService";
import { useParams } from "next/navigation";

export default function DetailsCommande() {
  const { id } = useParams();
  const [commande, setCommande] = useState(null);

  useEffect(() => {
    fetchCommande();
  }, []);

  const fetchCommande = async () => {
    try {
      const data = await getCommande(id);
      setCommande(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!commande) return <p>Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Détails de la Commande #{commande.id}</h1>
      <p>Total : {commande.total_price} FCFA</p>
      <ul>
        {commande.order_products?.map((item) => (
          <li key={item.id}>
            {item.product.name} - {item.quantity} × {item.product.price} FCFA
          </li>
        ))}
      </ul>
    </div>
  );
}
