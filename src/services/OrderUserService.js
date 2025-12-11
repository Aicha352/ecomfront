const API_URL = "http://127.0.0.1:8000/api/orders/";

// ✅ Créer une commande à partir du panier
export async function createOrder(orderData) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });

  if (!res.ok) throw new Error("Erreur lors de la création de la commande");
  return res.json();
}

// ✅ Récupérer une commande
export async function getOrder(id) {
  const res = await fetch(`${API_URL}${id}/`);
  if (!res.ok) throw new Error("Erreur lors du chargement de la commande");
  return res.json();
}

// ✅ Récupérer toutes les commandes
export async function getOrders() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Erreur lors du chargement des commandes");
  return res.json();
}
