import type { Product } from "@/types/products";
import { ProductCard } from "@/app/components/ProductCard/ProductCard";

interface ProductListProps {
  products: Product[];
  addToCart: (product: Product) => void;
}

export function ProductList({ products, addToCart }: ProductListProps) {
  return (
    <section>
      <h2 className="h4 mb-3">Produtos disponíveis</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </section>
  );
}
