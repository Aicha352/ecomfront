/**"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation"; // pour récupérer l'id depuis l'URL
//import { getPanierById } from "../api";

export default function DetailPanier() {
  const { id } = useParams(); // /dashboard/paniers/[id]
  const [panier, setPanier] = useState(null);

  useEffect(() => {
    if (id) {
      getPanierById(id).then(setPanier);
    }
  }, [id]);

  if (!panier) return <p className="p-4">⏳ Chargement du panier...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Détail du Panier #{panier.id}
      </h1>

      <div className="bg-white shadow-md p-4 rounded-md">
        <p><strong>Nom du client :</strong> {panier.client}</p>
        <p><strong>Date :</strong> {panier.date}</p>
        <p><strong>Total :</strong> {panier.total} FCFA</p>
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-2">Produits</h2>
      <ul className="space-y-2">
        {panier.produits.map((prod) => (
          <li
            key={prod.id}
            className="border p-3 rounded flex justify-between"
          >
            <span>{prod.nom} (x{prod.quantite})</span>
            <span>{prod.prix * prod.quantite} FCFA</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
**/
/** 
"use client";
import React, { useEffect, useState } from "react";
import { getPanier } from "../../../services/CartService";
import { useParams } from "next/navigation";

export default function DetailsPanier() {
  const { id } = useParams();
  const [panier, setPanier] = useState(null);

  useEffect(() => {
    if (id) {
      fetchPanier();
    }
  }, [id]);

  const fetchPanier = async () => {
    try {
      const data = await getPanier(id);
      setPanier(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!panier) return <p>Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Détails du Panier #{panier.id}</h1>
      <p>Total : {panier.total || panier.total_price} FCFA</p>
      <ul>
        {panier.produits?.map((item, index) => (
          <li key={index}>
            {item.nom} - {item.quantite} × {item.prix} FCFA
          </li>
        ))}
      </ul>
    </div>
  );
}
**/

"use client";
import React, { useEffect, useState } from "react";
import { getPanier } from "../../../services/CartService";
import { useParams } from "next/navigation";

export default function DetailsPanier() {
  const { id } = useParams();
  const [panier, setPanier] = useState(null);

  useEffect(() => {
    if (id) fetchPanier();
  }, [id]);

  const fetchPanier = async () => {
    const data = await getPanier(id);
    setPanier(data);
  };

  if (!panier) return <p>Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Détails du Panier #{panier.id}</h1>
      <p>Total : {panier.total_price} FCFA</p>
      <ul>
        {panier.produits?.map((item, index) => (
          <li key={index}>
            {item.nom} - {item.quantite} × {item.prix} FCFA
          </li>
        ))}
      </ul>
    </div>
  );
}
