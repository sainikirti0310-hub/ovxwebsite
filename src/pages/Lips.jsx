import ProductCard from "../components/ProductCard";
import {
  lipstickProducts,
  bundleProducts,
  lipLinerProducts
} from "../data/products";

export default function Lips() {
  const liner = lipLinerProducts[0];

  return (
    <main className="lips-page">
      <section className="lips-page-hero">
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797783537/file_00000000356882079ae592f9ed39acfa.png"
          alt="OVX lipstick collection"
        />
        <div className="lips-page-hero-caption">
          <span>OVX BEAUTY COLLECTION</span>
          <h1>THE ART OF LIPS.</h1>
          <p>Five shades. Two signature designs.</p>
        </div>
      </section>

      <section className="lips-products-area">
        <div className="lips-products-intro">
          <div>
            <span>THE OVX LIP COLLECTION</span>
            <h2>Find your signature.</h2>
          </div>
          <p>Explore every shade in both of our distinctive lipstick designs.</p>
        </div>

        <div className="lips-product-grid">
          {lipstickProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="lips-bundle-section">
        <div className="lips-bundle-heading">
          <span>EXCLUSIVE OVX COMBINATIONS</span>
          <h2>The Four-Shade Sets.</h2>
          <p>Four shades together. A special price on every combination.</p>
        </div>
        <div className="lips-bundle-grid">
          {bundleProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="lips-liner-editorial">
        <div className="lips-liner-image">
          <img
            src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797783558/file_00000000e6c88211a241fba101e768be.png"
            alt="OVX lip collection editorial"
          />
        </div>
        <div className="lips-liner-copy">
          <span>THE ART OF DEFINITION · OVX</span>
          <h2>Define your <em>expression.</em></h2>
          <p>Precision meets elegance. Create beautifully defined lips with your signature lip statement.</p>
          <ProductCard product={liner} />
        </div>
      </section>
    </main>
  );
}
