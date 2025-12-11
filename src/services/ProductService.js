

// services/ProductService.js
const API_URL = "http://localhost:8000/api/products/";

function getToken() {
  return localStorage.getItem("accessToken");
}

// 🔹 Liste des produits
export async function getProducts() {
  const res = await fetch(API_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error("Erreur GET products");
  return res.json();
}

// 🔹 Détails d'un produit
export async function getProduct(id) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error("Erreur GET product");
  return res.json();
}

// 🔹 Créer un produit
export async function addProduct(productData) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(productData),
  });
  if (!res.ok) throw new Error("Erreur POST product");
  return res.json();
}

// 🔹 Modifier un produit
export async function updateProduct(id, productData) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(productData),
  });
  if (!res.ok) throw new Error("Erreur PUT product");
  return res.json();
}

// 🔹 Modifier partiellement un produit
export async function patchProduct(id, productData) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(productData),
  });
  if (!res.ok) throw new Error("Erreur PATCH product");
  return res.json();
}

// 🔹 Supprimer un produit
export async function deleteProduct(id) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error("Erreur DELETE product");
  return res.status === 204;
}
