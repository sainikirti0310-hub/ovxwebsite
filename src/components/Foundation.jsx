import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductsContext";

export default function Foundation() {
  const { products } = useProducts();
  return (
    <section className="foundation-section" id="foundation">
      <div className="foundation-heading">
        <span>THE COMPLEXION COLLECTION · OVX</span>
        <h2>FOUNDATION<span>.</span></h2>
        <p>Where skin meets its most beautiful expression.</p>
      </div>
      <div className="shop-products-grid">
        {products.filter(product => product.category === "foundation").map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="foundation-bottom">
        <span>OVX BEAUTY LAB</span>
        <span>COMPLEXION, REDEFINED.</span>
      </div>
    </section>
  );
}

