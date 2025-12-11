
import api from "./api";

// Fonction pour récupérer le token depuis localStorage
const getAccessToken = () => localStorage.getItem("token");
const getRefreshToken = () => localStorage.getItem("refresh_token");

// Fonction pour sauvegarder les nouveaux tokens
const saveTokens = (access, refresh) => {
  localStorage.setItem("token", access);
  if (refresh) localStorage.setItem("refresh_token", refresh);
};

// Refresh automatique du token
const refreshAccessToken = async () => {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error("Aucun refresh token disponible");

  try {
    const response = await api.post("token/refresh/", { refresh });
    saveTokens(response.data.access, response.data.refresh);
    return response.data.access;
  } catch (err) {
    console.error("❌ Échec du refresh token :", err.response?.data || err.message);
    throw err;
  }
};

// Intercepteur pour gérer l'expiration du token
api.interceptors.request.use(
  async (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch {
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  }
);


export const createPayment = async (paymentData) => {
  try {
    const response = await api.post("transaction/create/", paymentData);
    console.log("✅ Paiement créé sur le serveur :", response.data);
    return response.data; // ✅ Retourne les vraies données (id, order_id, etc.)
  } catch (error) {
    console.error("❌ Erreur création paiement :", error.response?.data || error.message);
    throw error;
  }
};

// 🟢 Créer un paiement et envoyer OTP
/** *************19/10/2025 06h37  ***********************version corrigé   
 * export const sendOTP = async (orderId, numero) => {
  const data = {
    amount: 100,
    //order_id: Number(orderId),
    payment_method: "orange_bf_sans_redir",
    phone_number: "22657217544",
    description: "depot"
  };
  try {
    const response = await api.post("payment/create/", data);
    return response.data;
  } catch (err) {
    console.error("❌ Erreur sendOTP :", err.response?.data || err.message);
    throw err;
  }
};**/
/** 

export const sendOTP = async (orderId, numero, operateur, montant = 100, description = "Paiement via Ligdicash") => {
  const data = {
    amount: montant,
    // order_id: Number(orderId), // si nécessaire côté backend
    payment_method: operateur, 
    phone_number: numero,
    description,
  };

  try {
    const response = await api.post("payment/create/", data);
    console.log("✅ OTP envoyé :", response.data);
    return response.data;
  } catch (err) {
    console.error("❌ Erreur sendOTP :", err.response?.data || err.message);
    throw err;
  }
};
**/

export const initiateDirectPayment = async (orderId, amount) => {
  try {
    const res = await api.post("/payment/direct/", { order_id: orderId, amount });
    return res.data;
  } catch (error) {
    console.error("❌ Erreur paiement direct :", error.response?.data || error.message);
    throw error;
  }
};

export const sendOTP = async (orderId, numero, operateur, amount, description) => {
  // 🔥 1️⃣ Validation des données AVANT de construire le payload
  if (!orderId && (!amount || Number(amount) <= 0)) {
    throw new Error("Le montant est obligatoire pour un paiement sans commande.");
  }

  // 🔥 2️⃣ Construction dynamique du payload
  const data = {
    ...(orderId ? { order_id: Number(orderId) } : { amount: Number(amount) }),
    payment_method: operateur.includes("_sans_redir")
      ? operateur
      : `${operateur}_sans_redir`,
    phone_number: numero.startsWith("226") ? numero : `226${numero}`,
    description: description || "Paiement via Ligdicash",
  };

  console.log("🚀 [API CALL] POST payment/create/");
  console.log("📦 Payload :", data);

  // 🔥 3️⃣ Appel API sécurisé
  try {
    const response = await api.post("payment/create/", data);
    console.log("✅ [SUCCESS] payment/create/ →", response.data);
    return response.data;
  } catch (err) {
    console.error("💥 [ERROR] sendOTP() →", err.response?.data || err.message);
    console.error("📡 Requête échouée :", err.config?.url, err.config?.data);
    throw err;
  }
};




// Dans PaymentService.js
export const verifyOTP = async ({ amount, phone_number, otp, description, payment_method }) => {
  try {
    // Vérifie bien que amount est un nombre
    const payload = {
      //amount: 10,
      amount: Number(amount),
      payment_method: payment_method, // supprime tout sauf chiffres
      phone_number: phone_number.replace(/\D/g, ""),
      otp: otp,
      description:description,
    };

    console.log("📤 Payload verifyOTP :", payload);

    const response = await api.post("payment/verify/", payload);
    console.log("✅ Vérification OTP réussie :", response.data);
    return response.data;
  } catch (err) {
    console.error("❌ Erreur verifyOTP :", err);
    console.error("Response :", err.response?.data);
    console.error("Request :", err.request);
    console.error("Message :", err.message);
    throw err;
  }
};


// 🟣 Vérifier le statut du paiement (depuis le backend) ou le callback
export const checkPaymentStatus = async (token) => {
  try {
    const response = await api.post("payment/status/", { token });
    console.log("📡 Statut du paiement :", response.data);
    return response.data;
  } catch (err) {
    console.error("❌ Erreur checkPaymentStatus :", err.response?.data || err.message);
    throw err;
  }
};
