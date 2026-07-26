"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  if (["/login", "/register", "/cadastro"].includes(pathname)) return null;

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">WA Loja</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Abrir navegação">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <Link className="nav-link" href="/">Início</Link>
            <Link className="nav-link" href="/favorites">Favoritos</Link>
            <Link className="nav-link" href="/cart">Carrinho</Link>
            <button className="btn btn-outline-light btn-sm ms-lg-2" type="button" onClick={() => router.push("/login")}>Sair</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
