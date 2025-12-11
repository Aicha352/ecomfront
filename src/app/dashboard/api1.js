// =========================
// CONFIG API
// =========================
const API_BASE = "http://localhost:8000/api"; // 🔹 Change selon ton backend

// =========================
// API GENERIQUE
// =========================

// 📌 GET liste
export async function getData(endpoint) {
  const res = await fetch(`${API_BASE}/${endpoint}/`);
  if (!res.ok) throw new Error(`Erreur GET ${endpoint}`);
  return res.json();
}

// 📌 GET détail
export async function getDetails(endpoint, id) {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}/`);
  if (!res.ok) throw new Error(`Erreur GET ${endpoint} id=${id}`);
  return res.json();
}

// 📌 POST ajout
export async function addData(endpoint, data) {
  const res = await fetch(`${API_BASE}/${endpoint}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Erreur POST ${endpoint}`);
  return res.json();
}

// 📌 PUT/PATCH update
export async function updateData(endpoint, id, data, partial = false) {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}/`, {
    method: partial ? "PATCH" : "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Erreur UPDATE ${endpoint} id=${id}`);
  return res.json();
}

// 📌 DELETE
export async function deleteData(endpoint, id) {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}/`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(`Erreur DELETE ${endpoint} id=${id}`);
  return true;
}

// =========================
// WRAPPERS SPECIFIQUES
// =========================

// 🔹 Utilisateurs
export const getUtilisateurs = () => getData("utilisateurs");
export const addUtilisateur = (u) => addData("utilisateurs", u);
export const updateUtilisateur = (id, u) => updateData("utilisateurs", id, u);
export const deleteUtilisateur = (id) => deleteData("utilisateurs", id);

// 🔹 Produits
export const getProduits = () => getData("produits");
export const addProduit = (p) => addData("produits", p);
export const updateProduit = (id, p) => updateData("produits", id, p);
export const deleteProduit = (id) => deleteData("produits", id);

// 🔹 Paniers
export const getPaniers = () => getData("paniers");
export const getPanier = (id) => getDetails("paniers", id);
export const addPanier = (p) => addData("paniers", p);
export const updatePanier = (id, p) => updateData("paniers", id, p);
export const deletePanier = (id) => deleteData("paniers", id);

// 🔹 Commandes
export const getCommandes = () => getData("commandes");
export const getCommande = (id) => getDetails("commandes", id);
export const addCommande = (c) => addData("commandes", c);
export const updateCommande = (id, c) => updateData("commandes", id, c);
export const deleteCommande = (id) => deleteData("commandes", id);
