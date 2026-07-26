"use client";

import { useContext } from "react";
import Image from "next/image";

import { FavoritesContext } from "@/app/context/Favorites/FavoritesProvider";

export default function FavoritesPage() {
  const { favorites, setFavorites } = useContext(FavoritesContext);

  function removeFavorite(id: string): void {
    setFavorites((current) => current.filter((product) => product.id !== id));
  }

  return (
    <section className="py-4">
      <h1 className="mb-4">Produtos favoritos</h1>

      {favorites.length === 0 ? (
        <div className="alert alert-secondary">Nenhum produto foi favoritado.</div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {favorites.map((product) => {
            const firstPhoto = product.fotos?.[0];

            return (
              <article className="col" key={product.id}>
                <div className="card h-100 shadow-sm">
                  {firstPhoto && (
                    <Image
                      className="card-img-top product-image"
                      src={firstPhoto.src}
                      alt={firstPhoto.titulo || product.nome}
                      width={600}
                      height={400}
                    />
                  )}
                  <div className="card-body d-flex flex-column">
                    <h2 className="h5">{product.nome}</h2>
                    <p className="text-secondary">{product.descricao}</p>
                    <p className="fw-semibold mt-auto">
                      {Number(product.preco).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                    <button
                      className="btn btn-danger"
                      type="button"
                      onClick={() => removeFavorite(product.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
