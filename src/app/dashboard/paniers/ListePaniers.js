/**"use client";
import { deletePanier } from "../api";

export default function ListePaniers({ paniers, onDeleted, onEdit }) {
  const handleDelete = async (id) => {
    await deletePanier(id);
    onDeleted();
  };

  return (
    <div className="space-y-3">
      {paniers.map((p) => (
        <div
          key={p.id}
          className="p-4 border rounded-lg shadow flex justify-between items-start"
        >
          <div>
            <p className="font-semibold">Panier #{p.id}</p>
            <p className="text-sm text-gray-600">Utilisateur : {p.utilisateur}</p>
            <p className="text-sm text-gray-600">Total : {p.total} CFA</p>
            <ul className="ml-4 list-disc text-sm">
              {p.produits.map((prod) => (
                <li key={prod.id}>
                  {prod.nom} (x{prod.quantite}) – {prod.prix} CFA
                </li>
              ))}
            </ul>
          </div>
          <div className="space-x-2">
            <button
              onClick={() => onEdit(p)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Modifier
            </button>
            <button
              onClick={() => handleDelete(p.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
**/
/** 
"use client";
import React, { useEffect, useState } from "react";
//import { getPaniers } from "../services/CartService";
import {  getPaniers } from "../../../services/CartService";

export default function ListePaniers() {
  const [paniers, setPaniers] = useState([]);

  useEffect(() => {
    fetchPaniers();
  }, []);

  const fetchPaniers = async () => {
    try {
      const data = await getPaniers();
      setPaniers(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Liste des Paniers</h1>
      <ul>
        {paniers.map((panier) => (
          <li key={panier.id}>
            Panier #{panier.id} - Total : {panier.total_price} FCFA
          </li>
        ))}
      </ul>
    </div>
  );
}
**/

"use client";
import React, { useEffect, useState } from "react";
import { getPaniers } from "../../../services/CartService";
import Link from "next/link";

export default function ListePaniers() {
  const [paniers, setPaniers] = useState([]);

  useEffect(() => {
    fetchPaniers();
  }, []);

  const fetchPaniers = async () => {
    const data = await getPaniers();
    setPaniers(data.results || data);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des Paniers</h1>
      <ul>
        {paniers.map((panier) => (
          <li key={panier.id}>
            <Link href={`/dashboard/paniers/${panier.id}`}>
              Panier #{panier.id} - Total : {panier.total_price} FCFA
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
