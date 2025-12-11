"use client";
import React from "react";
import Link from "next/link";
import { Home, Users, Package, ShoppingCart, CreditCard } from "lucide-react";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">Mon Dashboard</h1>
        <nav className="space-x-4">
          <Link href="/" className="hover:underline">Accueil</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
        </nav>
      </header>

      {/* Contenu principal */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-gradient-to-b from-gray-400 to-gray-400 text-white shadow-2xl flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-gray-400">
              <h2 className="text-2xl font-bold tracking-wide text-center">
                 Dashboard
              </h2>
            </div>

            <nav className="mt-6">
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/dashboard/utilisateurs"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-400 transition-all rounded-lg"
                  >
                    <Users size={20} /> <span>Utilisateurs</span>
                  </Link>
                </li>

                <li>
                  <Link
                  
                    href="/dashboard/produit"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-700 transition-all rounded-lg"
                  >
                    <Package size={20} /> <span>Produits</span>
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/paniers"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-700 transition-all rounded-lg"
                  >
                    <ShoppingCart size={20} /> <span>Paniers</span>
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/commandes"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-700 transition-all rounded-lg"
                  >
                    <Home size={20} /> <span>Commandes</span>
                  </Link>
                </li>

                <li>
                  <Link
                    href="/dashboard/paiements"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-700 transition-all rounded-lg"
                  >
                    <CreditCard size={20} /> <span>Paiements</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Footer du sidebar */}
          <div className="p-4 text-center text-sm text-gray-400 border-t border-gray-700">
            © {new Date().getFullYear()} Aicha Dev 🚀
          </div>
        </aside>

        {/* Contenu */}
        <main className="flex-1 p-8 bg-gray-100">
          <div className="bg-white rounded-2xl shadow-lg p-6 min-h-[80vh]">
            {children}
          </div>
        </main>
      </div>

      {/* Footer global */}
      <footer className="bg-gray-800 text-white text-center p-4">
        © {new Date().getFullYear()} Mon E-commerce. Tous droits réservés.
      </footer>
    </div>
  );
}
