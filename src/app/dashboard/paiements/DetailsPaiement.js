"use client";
import React, { useEffect, useState } from "react";
import { getCommande } from "../services/PaymentService";
import { useParams } from "next/navigation";

export default function DetailsPaiement() {
  const { id } = useParams();
  const [paiement, setPaiement] = useState(null);

  useEffect(() => {
    fetchPaiement();
  }, []);

  const fetchPaiement = async () => {
    try {
      const data = await getCommande(id);
      setPaiement(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!paiement) return <p>Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Détails du Paiement #{paiement.id}</h1>
      <p>Montant : {paiement.amount} FCFA</p>
      <p>Statut : {paiement.status}</p>
    </div>
  );
}
