// src/services/AuthService.js

import api from "./api";

export const login = async (email, password) => {
  try {
    const res = await api.post("auth/login/", { email, password });
    const { access, refresh, user } = res.data;

    localStorage.setItem("accessToken", access);
    localStorage.setItem("refreshToken", refresh);
    localStorage.setItem("user", JSON.stringify(user));

    return user;
  } catch (error) {
    console.error("Erreur login :", error.response?.data || error.message);
    throw new Error(error.response?.data?.detail || "Impossible de se connecter");
  }
};

export const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
};

/*export const getToken = () => {
  return localStorage.getItem("accessToken") || null;
};

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

**/
export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("accessToken") || null;
  }
  return null; // Si on est côté serveur
};

export const getUser = () => {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }
  return null;
};


export const register = async (userData) => {
  try {
    // ⚠️ On ne passe pas par "api" car il ajoute automatiquement le token expiré
    const res = await fetch("http://127.0.0.1:8000/api/auth/register/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Erreur d’inscription :", errorData);
      throw new Error(errorData.detail || "Échec de l’inscription");
    }

    return await res.json();
  } catch (error) {
    console.error("Erreur d’inscription :", error.message);
    throw error;
  }
};
