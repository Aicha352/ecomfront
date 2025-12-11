

/**"use client";

import "../styles/globals.css";
import Navbar from "../components/Navbar";
import { CartProvider } from "../context/CartContext";

export const metadata = {
  title: "Ma Boutique",
  description: "Plateforme e-commerce avec Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-gray-100">
        <CartProvider>
          <Navbar />
          <main className="container mx-auto p-6">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
**/
/** 
"use client";
import React from "react";
import Link from "next/link";

export default function Layout({ children }) {
  return (

    
    <div className="flex flex-col min-h-screen">
      {/* Header */
    /** }
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">Mon Site E-commerce</h1>
        <nav className="mt-2">
          <Link href="/" className="mr-4 hover:underline">Accueil</Link>
          <Link href="/cart" className="mr-4 hover:underline">Panier</Link>
          <Link href="/checkout" className="mr-4 hover:underline">Paiement</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
        </nav>
      </header>

      {/* Contenu principal */
    /** }
      <main className="flex-1 p-6 bg-gray-100">
        {children}
      </main>

      {/* Footer */
    /** }
      <footer className="bg-gray-800 text-white text-center p-4">
        © {new Date().getFullYear()} Mon E-commerce. Tous droits réservés.
      </footer>
    </div>
  );
}
**/

/*
//"use client";
import "./globals.css";
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Ma Boutique",
  description: "Application e-commerce Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        {/* Header */
      /** }
        <header className="bg-blue-600 text-white p-4">
          <h1 className="text-2xl font-bold">Mon Site E-commerce</h1>
          <nav className="mt-2">
            <Link href="/" className="mr-4 hover:underline">Accueil</Link>
            <Link href="/cart" className="mr-4 hover:underline">Panier</Link>
            <Link href="/checkout" className="mr-4 hover:underline">Paiement</Link>
            <Link href="/dashboard" className="hover:underline">Dashboard</Link>
          </nav>
        </header>

        {/* Contenu principal */
      /** }
        <main className="flex-1 p-6 bg-gray-100">
          {children}
        </main>

        {/* Footer *}
        <footer className="bg-gray-800 text-white text-center p-4">
          © {new Date().getFullYear()} Mon E-commerce. Tous droits réservés.
        </footer>
      </body>
    </html>
  );
}
**/

/** 
// src/app/layout.js
import "./globals.css";
import Navbar from "../components/Navbar";
export const metadata = {
  title: "Ma Boutique",
  description: "Application e-commerce Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
  **/
 /** 
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";

export const metadata = {
  title: "Mon App",
  description: "Application avec authentification",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}**/
/** 

import "./globals.css";
import { AuthProvider } from "../context/AuthContext";

export const metadata = {
  title: "Mon App",
  description: "Application avec authentification",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
**/
/** 
import "./globals.css";
import Providers from "../components/Providers";

export const metadata = {
  title: "Mon App",
  description: "Application avec authentification",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

**/
/*
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";

export const metadata = {
  title: "Mon App",
  description: "Application avec authentification",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
**/
/*
import "./globals.css";
import Providers from "../components/Providers";

export const metadata = {
  title: "Ma Boutique",
  description: "E-commerce connecté avec Django",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
**/
/** 
import "./globals.css";
import Providers from "../components/Providers";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "E-commerce",
  description: "Boutique moderne",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Providers>
          <Navbar />
          <main className="p-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
**/

/** 
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import Navbar from "../components/Navbar"; // ✅ Assure-toi que le chemin est bon

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-gray-100">
        <AuthProvider>
          <CartProvider>
            <Navbar />  {/* ✅ Le menu sera visible partout */
          /*}
           /* <main className="p-6">{children}</main>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
**/
"use client"; // <-- Important !
// Ceci force tout le layout à être un Client Component

import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import Navbar from "../components/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar /> {/* Navbar sera visible partout */}
            <main className="p-6">{children}</main>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
