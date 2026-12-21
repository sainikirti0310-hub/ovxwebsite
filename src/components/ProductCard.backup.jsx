import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function ProductCard({ product }) {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const saved = isWishlisted(product.id);

  return (
    <article className="shop-product-card">
      <div className="shop-product-image">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <button
          type="button"
          className={`wishlist-heart ${saved ? "saved" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          title={saved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <span className="wishlist-heart-symbol" aria-hidden="true">
            {saved ? "♥" : "♡"}
          </span>
          <span className="wishlist-heart-label">
            {saved ? "SAVED" : "SAVE"}
          </span>
          <span className="wishlist-sparkle" aria-hidden="true">✦</span>
        </button>
      </div>

      <div className="shop-product-info">
        <span className="shop-product-shade">
          {product.shade ? `SHADE ${product.shade}` : product.category?.toUpperCase()}
        </span>

        <Link className="shop-product-title-link" to={`/product/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <p>{product.description}</p>

        <div className="shop-product-bottom">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <button type="button" onClick={() => addToBag(product)}>
            ADD TO BAG +
          </button>
        </div>
      </div>
    </article>
  );
}
