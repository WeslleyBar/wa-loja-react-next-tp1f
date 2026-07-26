import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

import { ToastContainer } from "react-toastify";

import { BootstrapClient } from "@/app/components/BootstrapClient/BootstrapClient";
import { Navbar } from "@/app/components/Navbar/Navbar";
import { FavoritesProvider } from "@/app/context/Favorites/FavoritesProvider";

export const metadata: Metadata = {
  title: "WA Loja - TP1",
  description: "Trabalho Prático 1 de Gerenciamento de Estado",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <FavoritesProvider>
          <Navbar />
          <main className="container pb-5">{children}</main>
          <ToastContainer position="top-right" autoClose={3000} />
          <BootstrapClient />
        </FavoritesProvider>
      </body>
    </html>
  );
}
