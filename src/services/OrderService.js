

// ✅ src/services/OrderService.js
import api from "./api";

/**
 * 🛍️ Créer une commande
 */
export const createOrder = async (orderData) => {
  try {
    const res = await api.post("orders/", orderData);
    console.log("✅ Commande créée sur le serveur :", res.data);
    return res.data; // ✅ on renvoie directement la data
  } catch (error) {
    console.error("❌ Erreur création commande :", error.response?.data || error.message);
    throw error;
  }
};

/**
 * 📦 Récupérer la liste de toutes les commandes
 */
export const getCommandes = async () => {
  try {
    const res = await api.get("orders/");
    return res.data;
  } catch (error) {
    console.error("❌ Erreur récupération commandes :", error.response?.data || error.message);
    throw error;
  }
};

/**
 * 🔍 Détails d’une commande spécifique
 */
export const getCommandeDetails = async (id) => {
  try {
    const res = await api.get(`orders/${id}/`);
    return res.data;
  } catch (error) {
    console.error("❌ Erreur récupération commande :", error.response?.data || error.message);
    throw error;
  }
};

/**
 * 🗑️ Supprimer une commande
 */
export const deleteCommande = async (id) => {
  try {
    await api.delete(`orders/${id}/`);
    console.log("🗑️ Commande supprimée :", id);
    return true;
  } catch (error) {
    console.error("❌ Erreur suppression commande :", error.response?.data || error.message);
    throw error;
  }
};
