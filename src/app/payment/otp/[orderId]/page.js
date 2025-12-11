



"use client";

import React, { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { sendOTP, verifyOTP, checkPaymentStatus } from "../../../../services/PaymentService";
import { OPERATEURS } from "../../../../data/operateurs";

export default function PaymentOTPPage() {
  const { orderId } = useParams();
  const searchParams = useSearchParams();

  const [numero, setNumero] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);
  const montantURL = searchParams.get("amount");
  const [amount, setAmount] = useState(montantURL || "");

  // 🌍 Pays / opérateurs
  const [pays, setPays] = useState("");
  const [operateur, setOperateur] = useState("");

  const PAYS = [
    { code: "bf", nom: "🇧🇫 Burkina Faso" },
    { code: "ci", nom: "🇨🇮 Côte d’Ivoire" },
    { code: "ml", nom: "🇲🇱 Mali" },
    { code: "ne", nom: "🇳🇪 Niger" },
    { code: "tg", nom: "🇹🇬 Togo" },
    { code: "bj", nom: "🇧🇯 Bénin" },
    { code: "cd", nom: "🇨🇩 RDC" },
    { code: "sn", nom: "🇸🇳 Sénégal" },
  ];

  const operateursFiltres = OPERATEURS.filter((op) =>
    op.code.includes(`_${pays}_`)
  );

  // 🟢 Étape 1 : Envoi OTP
  const handleSendOTP = async () => {
    if (!numero || !amount || !operateur) {
      setMessage("⚠️ Veuillez remplir tous les champs requis.");
      return;
    }

    setLoading(true);
    try {
      const response = await sendOTP(
        //orderId,
        orderId || null, // null si pas d'order_id
        numero,
        operateur,
        amount,
        `Paiement via Ligdicash (${operateur})`
      );

      console.log("Réponse OTP :", response);

      if (response?.token) {
        setToken(response.token);
        setMessage(`📩 OTP envoyé sur ${numero}.`);
        setStep(2);
      } else {
        setMessage("❌ Impossible d’initier le paiement.");
      }
    } catch (err) {
      console.error("Erreur OTP :", err);
      setMessage("⚠️ Erreur lors de l’envoi du code.");
    } finally {
      setLoading(false);
    }
  };
/*
  // 🟣 Étape 2 : Vérification OTP + suivi du statut
  const handleVerifyOTP = async () => {
    if (!otp || !numero || !amount || !operateur) {
      setMessage("⚠️ Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);
    try {
      const response = await verifyOTP({
        amount: Number(amount),
        payment_method: operateur,
        phone_number: numero,
        otp: otp,
        description: `Paiement de la commande #${orderId}`,
      });

      console.log("Réponse vérification OTP :", response);
      setMessage("⏳ Vérification du statut de paiement en cours...");

      if (token) {
        const statutPaiement = await checkPaymentStatus(token);
        console.log("📡 Statut du paiement :", statutPaiement);
        if(statutPaiement.payment_status === "success") {
          setMessage("✅ Paiement réussi !");
          setTimeout(() => {
            // Exemple : fermer modal ou rediriger
            window.location.href = "/confirmation";
          }, 1500);
        } else {
          setMessage(`⚠️ Statut : ${statutPaiement.payment_status}`);
        }
      } else {
        setMessage("⚠️ Token manquant pour vérifier le statut du paiement.");
      }
    } catch (err) {
      console.error("Erreur vérification OTP :", err);
      setMessage("❌ Une erreur est survenue pendant la vérification.");
    } finally {
      setLoading(false);
    }
  };
**/

// Dans ton composant React
const handleVerifyOTP = async () => {
  if (!otp) {
    setMessage("⚠️ Veuillez saisir le code OTP.");
    return;
  }

  if (!operateur) {
    setMessage("⚠️ Veuillez sélectionner un opérateur avant de vérifier l'OTP.");
    return;
  }

  setLoading(true);
  setMessage("⏳ Vérification du paiement en cours...");

  try {
    // ✅ Récupérer le montant depuis la commande
    const montantFinal = lastOrder?.amount ?? 0;

    const response = await verifyOTP({
      amount: montantFinal,
      phone_number: numero, // ou numeroClient si fixe
      otp,
      description: `Paiement de la commande #${lastOrder?.id}`,
      payment_method: operateur,
    });

    console.log("📡 Réponse vérification OTP :", response);

    if (token) {
      const statutPaiement = await checkPaymentStatus(token);
      console.log("📡 Statut du paiement :", statutPaiement);
      if (statutPaiement.payment_status === "success") {
        setMessage("✅ Paiement réussi !");
        setTimeout(() => setShowModal(false), 1500);
      } else {
        setMessage(`⚠️ Statut : ${statutPaiement.payment_status}`);
      }
    } else {
      setMessage("⚠️ Token manquant pour vérifier le statut du paiement.");
    }
  } catch (err) {
    console.error("❌ Erreur vérification OTP :", err);
    setMessage(err.response?.data?.error || "❌ Une erreur est survenue pendant la vérification.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Paiement OTP sécurisé
        </h1>

        {step === 1 && (
          <>
            <label className="block mb-2 font-medium text-gray-700">
              Sélectionnez votre pays
            </label>
            <select
              value={pays}
              onChange={(e) => { setPays(e.target.value); setOperateur(""); }}
              className="border rounded-lg px-4 py-2 w-full mb-4"
            >
              <option value="">-- Choisir un pays --</option>
              {PAYS.map((p) => (
                <option key={p.code} value={p.code}>{p.nom}</option>
              ))}
            </select>

            {pays && (
              <>
                <label className="block mb-2 font-medium text-gray-700">
                  Choisissez un opérateur
                </label>
                <select
                  value={operateur}
                  onChange={(e) => setOperateur(e.target.value)}
                  className="border rounded-lg px-4 py-2 w-full mb-4"
                >
                  <option value="">-- Sélectionner un opérateur --</option>
                  {operateursFiltres.map((op) => (
                    <option key={op.code} value={op.code}>{op.label}</option>
                  ))}
                </select>
              </>
            )}

            <label className="block mb-2 font-medium text-gray-700">
              Numéro de téléphone
            </label>
            <input
              type="text"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              placeholder="Ex: 22670000000"
              className="border rounded-lg px-4 py-2 w-full mb-4"
            />

            <label className="block mb-2 font-medium text-gray-700">
              Montant (FCFA)
            </label>
            <input
              type="number"
              value={amount}
              readOnly
              className="border rounded-lg px-4 py-2 w-full mb-4 bg-gray-100 text-gray-600 cursor-not-allowed"
            />

            <p className="mb-4 text-gray-600 text-sm">
              Un OTP sera envoyé sur votre numéro via l’opérateur choisi. Suivez les instructions sur votre téléphone.
            </p>

            <button
              onClick={handleSendOTP}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white font-medium w-full py-2 rounded-lg transition-all"
            >
              {loading ? "⏳ Envoi du code..." : "Recevoir le code OTP"}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label className="block mb-2 font-medium text-gray-700">
              Code OTP reçu
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Ex: 123456"
              className="border rounded-lg px-4 py-2 w-full mb-4"
            />
            <button
              onClick={handleVerifyOTP}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium w-full py-2 rounded-lg transition-all"
            >
              {loading ? "⏳ Vérification..." : "Valider le paiement"}
            </button>
          </>
        )}

        {message && <p className="text-center mt-4 text-gray-700 font-medium">{message}</p>}
      </div>
    </div>
  );
}
