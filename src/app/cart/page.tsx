"use client";

import { useState } from "react";
import { CartList } from "@/app/components/CartList/CartList";
import { CartSummary } from "@/app/components/CartSummary/CartSummary";
import { mockCartItems } from "@/mocks/cart-items";
import type { CartItemType } from "@/types/cart-items";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItemType[]>(mockCartItems);

  function removeItemFromCart(id: string): void {
    setCartItems((previousItems) => previousItems.filter((item) => item.id !== id));
  }

  const totalItems = cartItems.reduce((total, item) => total + item.quantidade, 0);
  const totalPrice = cartItems.reduce((total, item) => total + item.preco * item.quantidade, 0);

  return (
    <>
      <CartList cartItems={cartItems} removeItemFromCart={removeItemFromCart} />
      <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
    </>
  );
}
