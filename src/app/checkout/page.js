"use client";
import React, { useState, useEffect } from "react"; // <- problème

import { useCart } from "../../context/CartContext";
import { createOrder } from "../../services/OrderService";
import { sendOTP, verifyOTP, checkPaymentStatus, createPayment, initiateDirectPayment } from "../../services/PaymentService";
import { OPERATEURS } from "../../data/operateurs";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState(null);
  const [operateur, setOperateur] = useState("");
  const [amount, setAmount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const numeroClient = "22657217544";
  const totalAmount = cart.reduce((total, item) => total + Number(item.price) * (item.quantity || 1), 0);
  const frais = Math.ceil(totalAmount * 0.025);
  const totalAvecFrais = totalAmount + frais;

  const [pays, setPays] = useState("");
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

  const operateursFiltres = OPERATEURS.filter((op) => op.code.includes(`_${pays}_`));

  const handleCheckout = async () => {
    if (!cart.length) {
      setMessage("🛒 Votre panier est vide !");
      return;
    }
    setLoading(true);
    setMessage("");

    try {
      let orderId = null;
      try {
        const orderData = {
          status: "pending",
          total_amount: totalAmount,
          products: cart.map((item) => ({ product_id: item.id, quantity: item.quantity || 1 })),
        };
        const orderResponse = await createOrder(orderData);
        orderId = orderResponse.id ?? orderResponse.order?.id ?? null;
      } catch {
        console.warn("⚠️ Commande non créée, utilisation d’un ID temporaire.");
      }

      const tempOrder = { id: orderId ?? `temp-${Date.now()}`, amount: totalAmount };

      // 🔥 Check montant obligatoire
      if (!tempOrder.id && (!tempOrder.amount || Number(tempOrder.amount) <= 0)) {
        throw new Error("Le montant est obligatoire pour un paiement sans commande.");
      }

      setLastOrder(tempOrder);
      setAmount(totalAmount);
      setStep(1);
      setShowModal(true);
      clearCart();
    } catch (error) {
      console.error("❌ Erreur checkout :", error);
      setMessage("⚠️ Une erreur est survenue lors de la commande.");
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
    if (showSuccess) {
      // Stocke les infos dans localStorage
      const paymentData = {
        amount,
        operateur,
        pays,
        phone_number: numeroClient,
        status: "completed",
      };
      localStorage.setItem("lastPaymentData", JSON.stringify(paymentData));

      const timer = setTimeout(() => {
        router.push("/management"); // ou window.location.href = "/management"
      }, 3000); // 3 secondes

      return () => clearTimeout(timer);
    }
  }, [showSuccess, amount, operateur, pays]);


  const handleCreate = async () => {
    if (!lastOrder) {
      setMessage("⚠️ Aucune commande disponible pour créer la transaction.");
      return;
    }

    const paymentData = {
      amount: Number(lastOrder.amount),
      payment_method: "credit_card",
      status: "pending",
    };

    if (!lastOrder.id && (!paymentData.amount || Number(paymentData.amount) <= 0)) {
      setMessage("⚠️ Montant requis pour le paiement.");
      return;
    }

    try {
      const paymentResponse = await createPayment(paymentData);
      if (paymentResponse.transaction_url) {
        window.open(paymentResponse.transaction_url, "_blank", "noopener,noreferrer");
        setMessage("🎉 Paiement prêt ! Vérifiez la popup.");
      } else {
        setMessage("⚠️ L’URL du paiement est introuvable.");
      }
    } catch (err) {
      console.error("❌ Erreur paiement :", err);
      setMessage("⚠️ Une erreur est survenue pendant le paiement.");
    }
  };

  const handleDirectPayment = async () => {
    if (!lastOrder) {
      setMessage("⚠️ Aucune commande disponible pour le paiement direct.");
      return;
    }

    const orderId = lastOrder.id;
    const amount = Number(lastOrder.amount);

    if (!orderId && (!amount || Number(amount) <= 0)) {
      setMessage("⚠️ Le montant est obligatoire pour un paiement direct.");
      return;
    }

    try {
      const response = await initiateDirectPayment(amount);
      if (response?.transaction_url) {
        window.open(response.transaction_url, "_blank", "noopener,noreferrer");
        setMessage("🎉 Paiement direct prêt !");
      } else {
        window.open("/payment/create/", "_blank", "noopener,noreferrer");
      }
    } catch (error) {
      console.error("❌ Erreur paiement direct :", error);
      setMessage("⚠️ Impossible d’initier le paiement direct.");
    }
  };

  const handleSendOTP = async () => {
    if (!cart.length) {
      setMessage("🛒 Votre panier est vide !");
      return;
    }
    setLoading(true);
    setMessage("");

    try {
      let orderId = null;
      try {
        const orderData = {
          status: "pending",
          total_amount: totalAmount,
          products: cart.map((item) => ({ product_id: item.id, quantity: item.quantity || 1 })),
        };
        const orderResponse = await createOrder(orderData);
        orderId = orderResponse.id ?? orderResponse.order?.id ?? null;
      } catch {
        console.warn("⚠️ Commande non créée, utilisation d’un ID temporaire.");
      }

      const tempOrder = { id: orderId ?? `temp-${Date.now()}`, amount: totalAmount };

      if (!tempOrder.id && (!tempOrder.amount || Number(tempOrder.amount) <= 0)) {
        throw new Error("Le montant est obligatoire pour un paiement OTP.");
      }

      setLastOrder(tempOrder);
      setAmount(totalAmount);

      await sendOTP(
        tempOrder.id.startsWith("temp") ? null : tempOrder.id,
        numeroClient,
        "orange_bf_sans_redir",
        totalAmount,
        `Paiement automatique de la commande ${tempOrder.id}`
      );

      setStep(1);
      setShowModal(true);
      clearCart();
    } catch (error) {
      console.error("❌ Erreur checkout :", error);
      setMessage("⚠️ Une erreur est survenue lors de la commande.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
  try {
    if (!lastOrder || !operateur || !otp) {
      setMessage("⚠️ Commande, opérateur ou OTP manquant.");
      return;
    }

    // 🔹 Envoi / création de transaction si nécessaire
    const otpResponse = await sendOTP(
      lastOrder.id.startsWith("temp") ? null : lastOrder.id,
      numeroClient,
      operateur,
      lastOrder.amount,
      `Paiement de la commande ${lastOrder.id}`
    );

    // 🔹 Vérification OTP
    const verifyResponse = await verifyOTP({
      amount: otpResponse.amount || lastOrder.amount,
      phone_number: numeroClient,
      otp: otp,
      description: `Paiement de la commande #${lastOrder.id}`,
      payment_method: operateur
    });

    console.log("✅ OTP vérifié :", verifyResponse);

    setShowSuccess(true);
    setStep(3); // ou fermer modal
    clearCart();
  } catch (err) {
    console.error("❌ Erreur vérification OTP :", err);
    setMessage("❌ Échec de la vérification OTP.");
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-8 flex flex-col items-center justify-center">
      <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 max-w-2xl w-full border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Finalisation de votre commande</h1>

        {cart.length > 0 ? (
          <>
            <ul className="divide-y divide-gray-200 mb-6">
              {cart.map((item, index) => (
                <li key={index} className="py-3 flex justify-between text-gray-700">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-semibold text-green-600">{Number(item.price).toLocaleString()} FCFA</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-center text-lg font-semibold mb-6">
              <span>Total :</span>
              <span className="text-green-700">{totalAmount.toLocaleString()} FCFA</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className={`w-full py-3 rounded-xl text-white font-semibold transition-all duration-300 ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg"
              }`}
            >
              {loading ? "⏳ Traitement en cours..." : "Passer la commande"}
            </button>
          </>
        ) : (
          <p className="text-center text-gray-500">Votre panier est vide.</p>
        )}

        {message && <p className="mt-4 text-center text-blue-700 font-medium">{message}</p>}
      </div>

      {/* MODAL paiement */}
      {showModal && lastOrder && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
  <div className="bg-white/90 backdrop-blur-md border border-gray-200 rounded-2xl shadow-2xl p-8 text-center w-full max-w-2xl max-h-[90vh] overflow-y-auto">
    <h2 className="text-2xl font-semibold mb-4 text-gray-800"></h2>
      {/* --- Étape 1 : Choix du mode uniquement --- */}
      {step === 1 && (
        <>
        <button
 onClick={async () => {
  if (!lastOrder || !lastOrder.amount) {
    setMessage("⚠️ Montant ou commande manquant.");
    return;
  }
  console.log("💥 Paiement sans redirection sélectionné !");
  setStep(2);
  await sendOTP(
    lastOrder.id.startsWith("temp") ? null : lastOrder.id,
    numeroClient,
    "orange_bf_sans_redir",
    lastOrder.amount,
    `Paiement direct pour ${lastOrder.id}`
  );
}}

  className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg mb-3"
>
  Payer sans redirection (OTP)
</button>



          <button
            onClick={handleCreate} // Redirection immédiate vers Ligdicash
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg"
          >
            Payer avec redirection
          </button>
        </>
      )}

      {/* --- Étape 2 : Flow OTP avec pays/operateur --- */}
      {step === 2 && (
        <div>
          <div className="mb-4">
  <label className="block mb-2 font-medium text-gray-700">Choisir un pays</label>
  <div className="flex flex-wrap gap-2">
    {PAYS.map((p) => (
      <button
        key={p.code}
        type="button"
        onClick={() => {
          setPays(p.code);
          setOperateur("");
        }}
        className={`px-4 py-2 rounded-full border transition-all duration-200 ${
          pays === p.code
            ? "bg-blue-600 text-white border-blue-600 shadow-md scale-105"
            : "bg-white text-gray-700 border-gray-300 hover:bg-blue-50"
        }`}
      >
        {p.nom}
      </button>
    ))}
  </div>
</div>


          <p className="mb-2 text-gray-700 font-medium">Choisissez votre opérateur :</p>
         {pays && (
              <>
                <label className="block mb-2 font-medium text-gray-700">Opérateur</label>

<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
  {operateursFiltres.map(op => (
    <button
      key={op.code}
      type="button"
      onClick={() => setOperateur(op.code)}
      className={`
        flex items-center justify-center gap-2 border rounded-xl py-3 px-4 text-sm font-medium
        transition-all duration-200 
        ${operateur === op.code 
          ? "bg-blue-600 text-white border-blue-600 shadow-lg scale-105" 
          : "bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:shadow-md"}
      `}
    >
      {/* Si tu as un logo, tu peux le placer ici */}
      {op.icon && <img src={op.icon} alt={op.label} className="w-6 h-6" />}
      {op.label}
    </button>
  ))}
</div>

              </>
            )}
        

          {pays && operateur && (
              <div className="mb-4 p-4 bg-gray-100 rounded-lg text-left text-sm text-gray-700">
                <h3 className="font-medium mb-2"> Instructions pour {operateur.replace("_", " ")}</h3>
               <ol className="list-decimal ml-5 space-y-1">
  <li>Composez *144*4*6*{totalAvecFrais}# sur votre téléphone {operateur.includes("orange") ? "Orange Money" : "votre opérateur"}.</li>
  <li>Entrez votre code secret {operateur.includes("orange") ? "Orange Money" : "opérateur"}.</li>
  <li>Vous recevrez un code OTP à 6 chiffres par SMS.</li>
  <li>Le montant à confirmer est <strong>{amount} FCFA + {frais} FCFA de frais = {totalAvecFrais} FCFA</strong>.</li>
  <li>Saisissez le code OTP ci-dessous pour valider votre paiement :</li>
</ol>

{/* 🔹 Bouton pour créer la transaction et envoyer OTP */}
   {/**  <button
      onClick={handleSendOTP}
      disabled={loading}
      className="bg-green-600 hover:bg-green-700 text-white font-medium w-full py-2 rounded-lg mt-3"
    >
      {loading ? "⏳ Envoi OTP..." : "Envoyer OTP"}
    </button>**/}
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Ex: 123456"
                  className="border rounded-lg px-4 py-2 w-full mt-3"
                />

              
                <button
                  onClick={handleVerifyOTP}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium w-full py-2 rounded-lg mt-3"
                >
                  {loading ? "⏳ Vérification..." : "Valider le paiement"}
                </button>
              </div>
            )}

            <button
              onClick={() => setShowModal(false)}
              className="mt-6 text-gray-500 hover:text-gray-700 underline transition"
            >
              Annuler / Fermer
            </button>

          <p className="text-sm text-gray-500 mt-2">
            ⚠️ Après validation, votre paiement sera confirmé directement sur la plateforme.
          </p>
        </div>
      )}

      
    </div>
  </div>
)}


      {/* MODAL SUCCESS */}
    

    {showSuccess && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] animate-fadeIn">
    <div className="bg-white p-8 rounded-2xl shadow-2xl text-center transform scale-95 animate-[fadeIn_0.3s_ease-in-out, bounce_0.6s_ease-in-out_0.3s_forwards]">
      <h2 className="text-3xl font-bold text-green-600 mb-3"> Paiement réussi !</h2>
      <p className="text-gray-700 mb-4">
        Votre paiement de <strong>{amount} FCFA</strong> a été validé avec succès via{" "}
        <strong>{operateur}</strong> ({pays.toUpperCase()}).
      </p>
      <div className="w-16 h-16 mx-auto border-4 border-green-500 rounded-full flex items-center justify-center mb-4">
        <span className="text-green-500 text-3xl">✔️</span>
      </div>
      <p className="text-sm text-gray-500">Redirection en cours...</p>

      
    </div>
  </div>
)}

    </div>
  );
}
