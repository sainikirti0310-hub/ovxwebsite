import ProductCard from "./ProductCard";
import { compactProducts } from "../data/products";

export default function Compact() {
  return (
    <section className="compact-section" id="compact">
      <div className="compact-heading">
        <span>THE COMPLEXION COLLECTION · OVX</span>
        <h2>COMPACT<span>.</span></h2>
        <p>Refine your finish. Keep your confidence.</p>
      </div>
      <div className="shop-products-grid">
        {compactProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
