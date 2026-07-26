interface CartSummaryProps {
  totalItems: number;
  totalPrice: number;
}

export function CartSummary({ totalItems, totalPrice }: CartSummaryProps) {
  return (
    <section className="card shadow-sm mb-4">
      <div className="card-body">
        <h2 className="h5 card-title">Resumo do Carrinho</h2>
        <p className="mb-1">Quantidade total: <strong>{totalItems}</strong></p>
        <p className="mb-0">Valor total: <strong>{totalPrice.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</strong></p>
      </div>
    </section>
  );
}
