import type { CartItemType } from "@/types/cart-items";
import { CartItem } from "@/app/components/CartItem/CartItem";

interface CartListProps {
  cartItems: CartItemType[];
  removeItemFromCart: (id: string) => void;
}

export function CartList({ cartItems, removeItemFromCart }: CartListProps) {
  if (cartItems.length === 0) {
    return <div className="alert alert-info">O carrinho está vazio.</div>;
  }

  return (
    <section className="table-responsive mb-4">
      <h1 className="h4 mb-3">Produtos selecionados</h1>
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>Produto</th>
            <th>Valor Unitário</th>
            <th>Quantidade</th>
            <th>Valor Total</th>
            <th>Opções</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((cartItem) => (
            <CartItem key={cartItem.id} cartItem={cartItem} removeItemFromCart={removeItemFromCart} />
          ))}
        </tbody>
      </table>
    </section>
  );
}
