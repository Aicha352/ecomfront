

// src/services/CartService.js
import { getToken } from "./AuthService";

const API_URL = "http://127.0.0.1:8000/api/cart/";

// 🧾 Récupérer le panier
export async function getCart() {
  const res = await fetch(API_URL, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error("Erreur GET panier");
  return res.json();
}

// 🛒 Ajouter un produit au panier
export async function addPanier(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({
      products: [
        {
          product_id: data.product_id,
          quantity: data.quantity,
        },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("Erreur POST panier :", err);
    throw new Error("Erreur POST panier");
  }

  return res.json();
}

// ✏️ Mettre à jour quantité
export async function updatePanier(id, panier) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(panier),
  });
  if (!res.ok) throw new Error("Erreur PUT panier");
  return res.json();
}

// ❌ Supprimer un produit du panier
export async function deletePanier(id) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error("Erreur DELETE panier");
  return res.status === 204;
}
