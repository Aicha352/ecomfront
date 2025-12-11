


"use client";
import React from "react";
import { logout, isLoggedIn } from "../../../services/AuthService";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-10 border rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4">Mon Profil 👤</h1>

      {isLoggedIn() ? (
        <>
          <p>Bienvenue ! Vous êtes connecté ✅</p>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white py-2 mt-4 rounded hover:bg-red-600"
          >
            Se déconnecter
          </button>
        </>
      ) : (
        <>
          <p>Vous n’êtes pas connecté 😅</p>
          <button
            onClick={() => router.push("/auth/login")}
            className="bg-blue-500 text-white py-2 mt-4 rounded hover:bg-blue-600"
          >
            Se connecter
          </button>
        </>
      )}
    </div>
  );
}
