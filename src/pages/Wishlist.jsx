import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Wishlist() {
  const { wishlist } = useShop();

  return (
    <main className="wishlist-page">
      <div className="bag-heading">
        <span>YOUR PERSONAL EDIT</span>
        <h1>Wishlist</h1>
        <p>Pieces you would love to keep close.</p>
      </div>

      {wishlist.length ? (
        <div className="shop-product-grid">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-shop-page">
          <h2>Nothing saved just yet.</h2>
          <p>Save the products you love and find them here.</p>
          <Link to="/lips" className="luxury-link">DISCOVER LIPS ↗</Link>
        </div>
      )}
    </main>
  );
}
