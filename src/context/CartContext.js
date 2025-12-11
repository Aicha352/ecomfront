/**"use client";

import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
**/
/** 
"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter((item) => item.id !== productId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
**/

/*
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import {
  getCart,
  addPanier,
  deletePanier,
  updatePanier,
} from "../services/CartService";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 Charger le panier depuis le backend
  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      setCart(data.items || []);
    } catch (err) {
      console.error("Erreur chargement panier :", err);
      setError("Impossible de récupérer le panier.");
    } finally {
      setLoading(false);
    }
  };

  // 🔸 Charger automatiquement le panier à la connexion
  useEffect(() => {
    fetchCart();
  }, []);

  // 🔹 Ajouter un produit au panier (backend)
  const addToCart = async (product) => {
    try {
      await addPanier({
        product_id: product.id,
        quantity: product.quantity || 1,
      });
      await fetchCart();
    } catch (err) {
      console.error("Erreur ajout panier :", err);
      setError("Impossible d’ajouter au panier.");
    }
  };

  // 🔹 Supprimer un article
  const removeFromCart = async (id) => {
    try {
      await deletePanier(id);
      await fetchCart();
    } catch (err) {
      console.error("Erreur suppression panier :", err);
      setError("Impossible de supprimer l’article.");
    }
  };

  // 🔹 Mettre à jour quantité
  const updateQuantity = async (id, quantity) => {
    try {
      await updatePanier(id, { quantity });
      await fetchCart();
    } catch (err) {
      console.error("Erreur mise à jour panier :", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        updateQuantity,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
**/
/*
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import {
  getCart,
  addPanier,
  deletePanier,
  updatePanier,
} from "../services/CartService";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      setCart(data.items || []);
    } catch (err) {
      console.error("Erreur chargement panier :", err);
      setError("Impossible de récupérer le panier.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (product) => {
    try {
      await addPanier({
        product_id: product.id,
        quantity: product.quantity || 1,
      });
      await fetchCart();
    } catch (err) {
      console.error("Erreur ajout panier :", err);
      setError("Impossible d’ajouter au panier.");
    }
  };

  const removeFromCart = async (id) => {
    try {
      await deletePanier(id);
      await fetchCart();
    } catch (err) {
      console.error("Erreur suppression panier :", err);
      setError("Impossible de supprimer l’article.");
    }
  };

  const updateQuantity = async (id, quantity) => {
    try {
      await updatePanier(id, { quantity });
      await fetchCart();
    } catch (err) {
      console.error("Erreur mise à jour panier :", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        updateQuantity,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
**/

// src/context/CartContext.js
/**
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import {
  getCart,
  addPanier,
  deletePanier,
  updatePanier,
} from "../services/CartService";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      // ✅ adapte ici selon ta structure Django
      setCart(data.cart_products || []); 
    } catch (err) {
      console.error("Erreur chargement panier :", err);
      setError("Impossible de récupérer le panier.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (product) => {
    try {
      await addPanier({
        product_id: product.id,
        quantity: product.quantity || 1,
      });
      await fetchCart();
    } catch (err) {
      console.error("Erreur ajout panier :", err);
      setError("Impossible d’ajouter au panier.");
    }
  };

  const removeFromCart = async (id) => {
    try {
      await deletePanier(id);
      await fetchCart();
    } catch (err) {
      console.error("Erreur suppression panier :", err);
      setError("Impossible de supprimer l’article.");
    }
  };

  const updateQuantity = async (id, quantity) => {
    try {
      await updatePanier(id, { quantity });
      await fetchCart();
    } catch (err) {
      console.error("Erreur mise à jour panier :", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        updateQuantity,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
**/
/*
"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

//const CartContext = createContext();
export const CartContext = createContext();  // <-- export nommé
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // 🔹 Log chaque changement de panier
  useEffect(() => {
    console.log("🛒 Panier mis à jour :", cart);
  }, [cart]);

  const addToCart = (product) => {
    console.log("🔹 Ajout au panier :", product);
    setCart((prevCart) => {
      const exist = prevCart.find((item) => item.id === product.id);
      if (exist) {
        const updatedCart = prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
        console.log("🔹 Produit existant, quantité mise à jour :", updatedCart);
        return updatedCart;
      } else {
        const newCart = [...prevCart, product];
        console.log("🔹 Nouveau produit ajouté :", newCart);
        return newCart;
      }
    });
  };

  const removeFromCart = (productId) => {
    console.log("❌ Retrait du produit :", productId);
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    console.log("🗑️ Panier vidé");
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
**/

// src/context/CartContext.js
"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

// Création du context
const CartContext = createContext();

// Provider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    console.log("🛒 Panier mis à jour :", cart);
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find((item) => item.id === product.id);
      if (exist) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: product.quantity || 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook personnalisé pour utiliser le panier
export const useCart = () => useContext(CartContext);

// Export optionnel du context
export { CartContext };
