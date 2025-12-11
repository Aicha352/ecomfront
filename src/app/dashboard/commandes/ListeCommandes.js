/**"use client";
import { useEffect, useState } from "react";

import { getData, deleteData } from "../api";
export default function ListeCommandes() {
  const [commandes, setCommandes] = useState([]);

  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    const data = await getData("commandes");
    setCommandes(data);
  };

  const handleDelete = async (id) => {
    await deleteData("commandes", id);
    fetchCommandes();
  };

  return (
    <div className="space-y-2">
      {commandes.map((c) => (
        <div key={c.id} className="p-4 border rounded-lg shadow-sm flex justify-between">
          <div>
            <p className="font-semibold">Commande #{c.id}</p>
            <p className="text-sm text-gray-600">Utilisateur: {c.utilisateur}</p>
          </div>
          <button
            onClick={() => handleDelete(c.id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
}
**/


"use client";
import React, { useEffect, useState } from "react";
import { getCommandes } from "../services/OrderService";

export default function ListeCommandes() {
  const [commandes, setCommandes] = useState([]);

  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    try {
      const data = await getCommandes();
      setCommandes(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Liste des Commandes</h1>
      <ul>
        {commandes.map((commande) => (
          <li key={commande.id}>
            Commande #{commande.id} - Total : {commande.total_price} FCFA
          </li>
        ))}
      </ul>
    </div>
  );
}
