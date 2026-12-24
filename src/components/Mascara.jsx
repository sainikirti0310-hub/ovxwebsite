import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductsContext";

export default function Mascara() {
  const { products } = useProducts();
  return (
    <section className="mascara-section" id="mascara">
      <div className="mascara-heading">
        <p>OVX BEAUTY COLLECTION</p>
        <h2>MASCARA</h2>
        <span></span>
      </div>
      <div className="shop-products-grid">
        {products.filter(product => product.category === "mascara").map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <p className="mascara-note">Define your eyes. Own your expression.</p>
    </section>
  );
}

