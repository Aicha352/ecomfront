"use client";
import React from "react";
import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">Mon Site E-commerce</h1>
        <nav className="mt-2">
          <Link href="/" className="mr-4 hover:underline">Accueil</Link>
          <Link href="/cart" className="mr-4 hover:underline">Panier</Link>
          <Link href="/checkout" className="mr-4 hover:underline">Paiement</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
        </nav>
      </header>

      {/* Contenu principal */}
      <main className="flex-1 p-6 bg-gray-100">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4">
        © {new Date().getFullYear()} Mon E-commerce. Tous droits réservés.
      </footer>
    </div>
  );
}
