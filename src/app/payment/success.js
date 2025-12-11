"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PaymentSuccessPage() {
  const [payment, setPayment] = useState(null);
  const router = useRouter();

  useEffect(() => {
    console.log("📌 PaymentSuccessPage chargé");

    const data = localStorage.getItem("lastPaymentData");
    console.log("📦 Données récupérées depuis localStorage :", data);

    if (data) {
      setPayment(JSON.parse(data));
      console.log("✅ Paiement analysé et stocké dans l'état :", JSON.parse(data));
    } else {
      console.warn("⚠️ Aucune donnée de paiement trouvée, redirection vers l'accueil");
      router.push("/");
    }
  }, [router]);

  if (!payment) {
    console.log("⏳ Waiting for payment data...");
    return null;
  }

  console.log("🎉 Affichage de la page avec les données du paiement :", payment);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 via-white to-blue-50 p-8">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-6">✅ Paiement réussi !</h1>

        <div className="text-left text-gray-700 space-y-2 mb-6">
          <p><strong>Montant :</strong> {payment.amount.toLocaleString()} FCFA</p>
          <p><strong>Opérateur :</strong> {payment.operator}</p>
          <p><strong>Numéro :</strong> {payment.phone_number}</p>
          <p><strong>Transaction ID :</strong> {payment.transaction_id}</p>
          <p><strong>Token :</strong> {payment.token}</p>
          <p><strong>Status :</strong> {payment.status}</p>
        </div>

        <button
          onClick={() => {
            console.log("🔙 Retour à l'accueil déclenché");
            router.push("/");
          }}
          className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg"
        >
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
}
