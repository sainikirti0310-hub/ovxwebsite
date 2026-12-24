import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductsContext";

export default function Blush() {
  const { products } = useProducts();
  return (
    <section className="blush-section" id="blush">
      <div className="blush-heading">
        <p>OVX BEAUTY COLLECTION</p>
        <h2>BLUSH</h2>
        <span></span>
      </div>
      <div className="shop-products-grid">
        {products.filter(product => product.category === "blush").map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="blush-campaign">
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797783603/file_00000000415082118ba684cb8e033adf.png"
          alt="OVX blush beauty campaign"
        />
        <div className="blush-campaign-caption">
          <p>THE ART OF A NATURAL FLUSH</p>
          <h3>Colour that feels like you.</h3>
        </div>
      </div>
    </section>
  );
}

