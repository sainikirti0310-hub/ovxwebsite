import ProductCard from "./ProductCard";
import { mascaraProducts } from "../data/products";

export default function Mascara() {
  return (
    <section className="mascara-section" id="mascara">
      <div className="mascara-heading">
        <p>OVX BEAUTY COLLECTION</p>
        <h2>MASCARA</h2>
        <span></span>
      </div>
      <div className="shop-products-grid">
        {mascaraProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <p className="mascara-note">Define your eyes. Own your expression.</p>
    </section>
  );
}
