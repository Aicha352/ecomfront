"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getPaymentDetails } from "../../../services/PaymentService";

export default function CheckoutDetailsPage() {
  const { id } = useParams();
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🕐 Récupération du paiement depuis Django
  const fetchPayment = async () => {
    try {
      setLoading(true);
      const data = await getPaymentDetails(id);
      setPayment(data);
      setError(null);
    } catch (err) {
      console.error("❌ Erreur récupération paiement :", err);
      setError("Impossible de récupérer le paiement. Réessaye plus tard !");
    } finally {
      setLoading(false);
    }
  };

  // 🔁 Actualisation toutes les 5 secondes
  useEffect(() => {
    if (!id) return;
    fetchPayment();
    const interval = setInterval(fetchPayment, 5000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) return <p className="p-6">Chargement du paiement... ⏳</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (!payment) return <p className="p-6">Aucune donnée de paiement trouvée.</p>;

  // 🧠 Couleur selon le statut
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "failed":
        return "bg-red-100 text-red-700";
      case "processing":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-2xl shadow-md mt-10">
      <h1 className="text-2xl font-bold mb-4">🧾 Détail du Paiement</h1>

      <div className="space-y-4">
        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold">ID du paiement :</span>
          <span>{payment.id}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold">Montant :</span>
          <span className="text-green-600 font-bold">
            {payment.amount?.toLocaleString()} FCFA
          </span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold">Méthode :</span>
          <span className="capitalize">{payment.payment_method}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold">Statut :</span>
          <span className={`px-3 py-1 rounded-full font-semibold ${getStatusColor(payment.status)}`}>
            {payment.status}
          </span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold">Créé le :</span>
          <span>{new Date(payment.created_at).toLocaleString()}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold">Dernière mise à jour :</span>
          <span>{new Date(payment.updated_at).toLocaleString()}</span>
        </div>

        {payment.transaction_id && (
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Transaction ID :</span>
            <span>{payment.transaction_id}</span>
          </div>
        )}

        {payment.transaction_token && (
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Token :</span>
            <span>{payment.transaction_token}</span>
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        {payment.status === "completed" ? (
          <p className="text-green-600 font-bold text-lg">
            ✅ Paiement réussi ! Merci pour votre achat 💚
          </p>
        ) : payment.status === "failed" ? (
          <p className="text-red-600 font-bold text-lg">
            ❌ Paiement échoué. Veuillez réessayer.
          </p>
        ) : (
          <p className="text-gray-600 italic">
            ⏳ Paiement en cours... Cette page se met à jour automatiquement.
          </p>
        )}
      </div>
    </div>
  );
}
