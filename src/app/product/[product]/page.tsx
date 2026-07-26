"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { getProducts } from "@/app/services/products";

export default function ProductDetailsPage() {
  const params = useParams<{ product: string }>();
  const productId = params.product;

  const {
    data: products,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProducts(),
    enabled: Boolean(productId),
  });

  const product = products?.find((item) => String(item.id) === productId);

  if (isPending) {
    return (
      <div className="alert alert-info mt-4">
        Carregando produto...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="alert alert-danger mt-4">
        Erro ao carregar o produto: {error.message}
      </div>
    );
  }

  if (!product) {
    return (
      <div className="alert alert-warning mt-4">
        Produto não encontrado.
      </div>
    );
  }

  const firstPhoto = product.fotos?.[0];

  return (
    <section className="py-4">
      <div className="row g-4 align-items-start">
        <div className="col-12 col-lg-6">
          {firstPhoto && (
            <Image
              className="img-fluid rounded shadow-sm"
              src={firstPhoto.src}
              alt={firstPhoto.titulo || product.nome}
              width={900}
              height={650}
            />
          )}
        </div>

        <div className="col-12 col-lg-6">
          <h1>{product.nome}</h1>

          <p className="lead text-secondary">
            {product.descricao}
          </p>

          <p className="fs-3 fw-bold">
            {Number(product.preco).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
        </div>
      </div>
    </section>
  );
}