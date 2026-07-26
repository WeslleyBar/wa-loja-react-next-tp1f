"use client";

import { useContext } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { FavoritesContext } from "@/app/context/Favorites/FavoritesProvider";
import type { Product } from "@/types/products";

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
}

export function ProductCard({ product, addToCart }: ProductCardProps) {
  const router = useRouter();
  const { favorites, setFavorites } = useContext(FavoritesContext);
  const firstPhoto = product.fotos?.[0];
  const price = Number(product.preco);
  const isFavorite = favorites.some((favorite) => favorite.id === product.id);

  function viewProductDetails(productName: string): void {
    router.push(`/product/${encodeURIComponent(productName.toLowerCase())}`);
  }

  function toggleFavorite(): void {
    if (isFavorite) {
      setFavorites((current) => current.filter((item) => item.id !== product.id));
      toast.info(`${product.nome} foi removido dos favoritos.`);
      return;
    }

    setFavorites((current) => [...current, product]);
    toast.success(`${product.nome} foi adicionado aos favoritos.`);
  }

  return (
    <article className="col">
      <div className="card h-100 shadow-sm">
        {firstPhoto ? (
          <Image
            className="card-img-top product-image clickable"
            src={firstPhoto.src}
            alt={firstPhoto.titulo || product.nome}
            width={600}
            height={400}
            onClick={() => viewProductDetails(product.nome)}
          />
        ) : (
          <div className="product-image d-flex align-items-center justify-content-center bg-secondary-subtle">
            Sem imagem
          </div>
        )}

        <div className="card-body d-flex flex-column">
          <h3 className="h5 card-title">{product.nome}</h3>
          <p className="card-text text-secondary">{product.descricao}</p>
          <p className="fs-5 fw-semibold mt-auto">
            {price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>

          <div className="d-grid gap-2">
            <button className="btn btn-primary" type="button" onClick={() => addToCart(product)}>
              Adicionar no carrinho
            </button>
            <button
              className={isFavorite ? "btn btn-success" : "btn btn-outline-danger"}
              type="button"
              onClick={toggleFavorite}
            >
              {isFavorite ? "Favoritado" : "Favoritar"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
