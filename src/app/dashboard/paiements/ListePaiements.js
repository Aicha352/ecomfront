"use client";
import React, { useEffect, useState } from "react";
import { getCommandes } from "../services/PaymentService";

export default function ListePaiements() {
  const [paiements, setPaiements] = useState([]);

  useEffect(() => {
    fetchPaiements();
  }, []);

  const fetchPaiements = async () => {
    try {
      const data = await getCommandes();
      setPaiements(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Liste des Paiements</h1>
      <ul>
        {paiements.map((paiement) => (
          <li key={paiement.id}>
            Paiement #{paiement.id} - Statut : {paiement.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
