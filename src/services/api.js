

// src/services/api.js
import axios from "axios";
import { getToken } from "./AuthService"; // Assure-toi que ce fichier existe bien

// Création d'une instance Axios avec la base URL de ton API Django
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur pour ajouter automatiquement le token JWT (si présent)
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
