import { minPrice, type Product } from "@/domain/menu";
import { formatCOP } from "@/domain/money";

export function ProductPrice({ product }: { product: Product }) {
  return (
    <span className="whitespace-nowrap font-display text-2xl text-ketchup">
      {product.variants.length > 1 && <span className="mr-1.5 font-sans text-sm font-semibold text-bark">desde</span>}
      {formatCOP(minPrice(product))}
    </span>
  );
}
