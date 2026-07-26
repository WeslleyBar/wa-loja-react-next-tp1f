import type { CartItemType } from "@/types/cart-items";

interface CartItemProps {
  cartItem: CartItemType;
  removeItemFromCart: (id: string) => void;
}

export function CartItem({ cartItem, removeItemFromCart }: CartItemProps) {
  const itemTotal = cartItem.preco * cartItem.quantidade;

  return (
    <tr>
      <td>{cartItem.nome}</td>
      <td>{cartItem.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
      <td>{cartItem.quantidade}</td>
      <td>{itemTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
      <td>
        <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => removeItemFromCart(cartItem.id)}>
          Remover
        </button>
      </td>
    </tr>
  );
}
