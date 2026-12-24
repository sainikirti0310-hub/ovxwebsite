import ProductCard from "./ProductCard";
import { blushProducts } from "../data/products";

export default function Blush() {
  return (
    <section className="blush-section" id="blush">
      <div className="blush-heading">
        <p>OVX BEAUTY COLLECTION</p>
        <h2>BLUSH</h2>
        <span></span>
      </div>
      <div className="shop-products-grid">
        {blushProducts.map(product => (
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
