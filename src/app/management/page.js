"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ManagementPage() {
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("lastPaymentData");
    if (saved) {
      const parsed = JSON.parse(saved);
      setPayment(parsed);

      // Si la transaction a un external_id, tente de récupérer les données à jour
      if (parsed.external_id) {
        axios
          .get(`http://127.0.0.1:8000/api/payment/status/${parsed.external_id}/`)
          .then((res) => {
            if (res.data) {
              setPayment(res.data);
              localStorage.setItem("lastPaymentData", JSON.stringify(res.data));
            }
          })
          .catch(() =>
            console.warn("Impossible d’actualiser le paiement depuis l’API")
          );
      }
    } else {
      console.warn("Aucun paiement trouvé dans le localStorage");
    }
    setLoading(false);
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-600">
        <p>Chargement des informations du paiement...</p>
      </div>
    );

  if (!payment)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-600">
        <p>Aucune donnée de paiement disponible.</p>
      </div>
    );

  // Formater la date / heure
  const dateTime = payment.timestamp
    ? new Date(payment.timestamp).toLocaleString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : new Date().toLocaleString("fr-FR");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg border border-gray-100 text-center animate-fadeIn">
        <h1 className="text-3xl font-bold text-green-700 mb-4">
          Paiement confirmé
        </h1>
        <p className="text-gray-700 mb-6">
          Votre paiement via <strong>{payment.operateur || payment.operator}</strong>{" "}
          {payment.pays ? `(${payment.pays.toUpperCase()})` : ""} a été validé avec succès.
        </p>

        <div className="text-left space-y-2 text-gray-700">
          {payment.customer_firstname && payment.customer_lastname && (
            <p>
              <strong>Nom complet :</strong> {payment.customer_firstname} {payment.customer_lastname}
            </p>
          )}
          <p>
            <strong>Montant :</strong> {payment.amount?.toLocaleString()} FCFA
          </p>
          <p>
            <strong>Téléphone :</strong> {payment.customer || payment.phone_number}
          </p>
          <p>
            <strong>Statut :</strong>{" "}
            <span
              className={`font-semibold ${
                payment.status === "success" || payment.status === "completed"
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {payment.status === "success" || payment.status === "completed"
                ? "Terminée"
                : payment.status}
            </span>
          </p>
          {payment.transaction_id && (
            <p>
              <strong>Transaction ID :</strong> {payment.transaction_id}
            </p>
          )}
          <p>
            <strong>Heure :</strong> {dateTime}
          </p>
          {payment.message && (
            <p>
              <strong>Message :</strong> {payment.message}
            </p>
          )}
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("lastPaymentData");
            window.location.href = "/produits"; // redirection vers la page produits
          }}
          className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Retour à l’accueil
        </button>
      </div>
    </div>
  );
}
