

"use client"; // ← Ajoute cette ligne en haut

import { useState } from "react";
import { login } from "../../../services/AuthService";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await login(email, password);
      setMessage("Connexion réussie !");
      router.push("/produits"); // ← redirection après login
    } catch (error) {
      setMessage("❌ " + error.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg mt-10">
      <h1 className="text-2xl font-bold mb-4">Connexion</h1>
      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <button className="bg-blue-500 text-white p-2 rounded">
          Se connecter
        </button>
      </form>
      {message && <p className="mt-3 text-center">{message}</p>}
    </div>
  );
}
