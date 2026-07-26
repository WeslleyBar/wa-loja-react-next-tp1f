"use client";

import { useState } from "react";

import { CartSummary } from "@/app/components/CartSummary/CartSummary";
import { ProductList } from "@/app/components/ProductList/ProductList";
import { mockProducts } from "@/mocks/products";
import type { Product } from "@/types/products";

export default function ProductsPage() {
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  function addToCart(product: Product): void {
    setTotalItems((previousTotal) => previousTotal + 1);
    setTotalPrice((previousTotal) => previousTotal + Number(product.preco));
  }

  return (
    <>
      <h1 className="display-6 fw-bold mb-4">WB Eletrônicos</h1>
      <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
      <ProductList products={mockProducts} addToCart={addToCart} />
    </>
  );
}
