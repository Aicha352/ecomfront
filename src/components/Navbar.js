/**"use client";

import Link from "next/link";
//import { useCart } from "../context/CartContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();

  return (
    <nav className="bg-white p-4 shadow flex justify-between">
      <Link href="/" className="font-bold text-xl">Ma Boutique</Link>
      <Link href="/cart" className="flex items-center gap-2">
        🛒 Panier ({cartItems.length})
      </Link>
    </nav>
  );
}
**/
/** 

"use client";

import React, { useEffect, useState } from "react";
import { logout, isLoggedIn } from "../services/AuthService";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      setLoggedIn(isLoggedIn());
      if (storedUser) setUser(JSON.parse(storedUser));
    }
  }, []);

  // Permet de rafraîchir l’état lors d’un changement (login/logout)
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem("user");
      setLoggedIn(isLoggedIn());
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    setUser(null);
    window.location.href = "/auth/login"; // Redirection après logout
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Ma Boutique</h1>

      {loggedIn && user ? (
        <div className="flex items-center gap-4">
          <span>👤 {user.first_name} {user.last_name}</span>
          <span>📧 {user.email}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Déconnexion
          </button>
        </div>
      ) : (
        <div>
          <a href="/auth/login" className="px-3 py-1 text-blue-600">Connexion</a>
        </div>
      )}
    </nav>
  );
}**/
/*
"use client";
import Link from "next/link";
import { getUser, logout } from "../services/AuthService";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center text-white">
      <Link href="/">Ma Boutique</Link>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span>Bienvenue, {user.first_name} {user.last_name}</span>
            <span>({user.role})</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <Link href="/login">Connexion</Link>
        )}
      </div>
    </nav>
  );
}

**/
/*
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";
import { getUser, logout } from "../services/AuthService";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const { cart, reloadCart } = useCart();
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  // 🧮 Nombre total d'articles
  const totalItems = cart?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
      {/* Logo */
    /*}
      <Link href="/" className="text-2xl font-bold text-green-400">
        🛍️ Ma Boutique
      </Link>

      {/* Liens */
    /*}
      <div className="flex items-center gap-6">
        <Link href="/" className="hover:text-green-400">
          Produits
        </Link>

        {/* Panier */
      /*}
        <Link href="/cart" className="relative hover:text-green-400">
          <ShoppingCart className="w-6 h-6" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          )}
        </Link>

        {/* Utilisateur */
      /*}
        {user ? (
          <>
            <span>
              👋 {user.first_name} {user.last_name}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <Link href="/login" className="hover:text-green-400">
            Connexion
          </Link>
        )}
      </div>
    </nav>
  );
}
**/
/** 
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUser, logout } from "../services/AuthService";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { cart } = useCart(); // ✅ Récupère le panier global

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center text-white">
      <Link href="/" className="text-lg font-bold">
        🏪 Ma Boutique
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/cart" className="relative">
          🛒
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>

        {user ? (
          <>
            <span>
              Bienvenue, {user.first_name} {user.last_name}
            </span>
            <span className="text-sm text-gray-300">({user.role})</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <Link href="/login" className="hover:underline">
            Connexion
          </Link>
        )}
      </div>
    </nav>
  );
}
**/
/*
"use client";

import Link from "next/link";
import { getUser, logout } from "../services/AuthService";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { cart } = useCart();

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center text-white">
      <Link href="/">Ma Boutique</Link>

      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span>Bienvenue, {user.first_name}</span>
            <span>({user.role})</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <Link href="/login">Connexion</Link>
        )}

        <Link href="/cart" className="relative">
          🛒
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {cart.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}**/
/** 
"use client";
import { useAuth } from "../context/AuthContext";

import Link from "next/link";
//import { useCart } from "../context/CartContext";
import { useCart } from "../context/CartContext";

//import { useCart } from "../context/cartcontext";

import { useEffect, useState } from "react";
import { getUser, logout } from "../services/AuthService";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const { cart } = useCart();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = getUser();
    console.log("👤 Utilisateur connecté :", currentUser);
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    logout();
    console.log("🚪 Utilisateur déconnecté");
    router.push("/auth/login");
  };

  // 🧮 Nombre total d'articles dans le panier
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-gray-300 p-4 flex justify-between items-center text-white">
      <Link href="/produits" className="text-lg font-bold">
         Ma Boutique
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/cart" className="relative">
          🛒
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {totalItems}
            </span>
          )}
        </Link>

        {user ? (
          <>
            <span>Bienvenue, {user.first_name}</span>
            <span>({user.role})</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <Link href="/auth/login">Connexion</Link>
        )}
      </div>
    </nav>
  );
}

**/
"use client";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth(); // ✅ récupère le user en direct du contexte
  const { cart } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-blue-800 p-4 flex justify-between items-center text-white">
      <Link href="/produits" className="text-lg font-bold">
         Ma Boutique
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/cart" className="relative">
          🛒
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {totalItems}
            </span>
          )}
        </Link>

        {user ? (
          <>
            <span>Bienvenue, {user.first_name}</span>
            <span>({user.role})</span>
            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <Link href="/auth/login">Connexion</Link>
        )}
      </div>
    </nav>
  );
}
