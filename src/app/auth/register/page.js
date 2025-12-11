"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ pour la redirection Next.js
import { register } from "../../../services/AuthService";

export default function RegisterPage() {
  const router = useRouter(); // hook de navigation Next.js
  const [form, setForm] = useState({
    email: "",
    password: "",
    phone_number: "",
    first_name: "",
    last_name: "",
    role: "user",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // pour éviter les double clics

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await register(form);
      console.log("Utilisateur inscrit :", data);

      // ✅ message de succès
      setMessage("✅ Inscription réussie ! Redirection en cours...");
      
      // ⏳ petite pause avant de rediriger
      setTimeout(() => {
        router.push("/auth/login");
      }, 1500);

    } catch (error) {
      console.error(error);
      setMessage("❌ Erreur d’inscription. Vérifie les informations saisies.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow-lg mt-10 bg-white/90">
      <h1 className="text-2xl font-bold mb-4 text-center">Créer un compte</h1>

      <form onSubmit={handleRegister} className="flex flex-col gap-3">
        <input
          name="first_name"
          placeholder="Prénom"
          value={form.first_name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="last_name"
          placeholder="Nom"
          value={form.last_name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="phone_number"
          placeholder="Téléphone (+226...)"
          value={form.phone_number}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="password"
          type="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`${
            loading ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
          } text-white py-2 rounded transition`}
        >
          {loading ? "Inscription..." : "S’inscrire"}
        </button>
      </form>

      {message && (
        <div
          className={`mt-4 text-center font-medium ${
            message.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
