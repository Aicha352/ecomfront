const API_URL = "http://127.0.0.1:8000/api/cart/";

// ✅ Récupérer le panier depuis le localStorage
export function getLocalCart() {
  if (typeof window === "undefined") return [];
  const cart = localStorage.getItem("user_cart");
  return cart ? JSON.parse(cart) : [];
}

// ✅ Sauvegarder le panier dans le localStorage
export function saveLocalCart(cart) {
  if (typeof window !== "undefined") {
    localStorage.setItem("user_cart", JSON.stringify(cart));
  }
}

// ✅ Ajouter un produit au panier local
export function addToCart(product) {
  let cart = getLocalCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveLocalCart(cart);
  return cart;
}

// ✅ Supprimer un produit du panier local
export function removeFromCart(productId) {
  let cart = getLocalCart().filter((item) => item.id !== productId);
  saveLocalCart(cart);
  return cart;
}

// ✅ Vider le panier local
export function clearCart() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user_cart");
  }
}

// ✅ Optionnel : envoyer le panier à l’API Django
export async function syncCartToServer(cartData) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cartData),
  });
  if (!res.ok) throw new Error("Erreur lors de la synchronisation du panier");
  return res.json();
}

export function updateQuantity(productId, quantity) {
  let cart = getLocalCart();
  const product = cart.find(item => item.id === productId);
  if (product) {
    product.quantity = quantity > 0 ? quantity : 1;
  }
  saveLocalCart(cart);
  return cart;
}
