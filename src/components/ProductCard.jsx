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
          className={`wishlist-heart ${saved ? "saved" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={saved}
          type="button"
        >
          <svg
  className="kiss-mark-svg"
  viewBox="0 0 48 34"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <path
    className="kiss-lips"
    d="M2.5 12
       C5.5 8.1 10.5 4.8 15.2 5.8
       C18.7 6.4 21.3 9.7 24 10.2
       C26.7 9.7 29.3 6.4 32.8 5.8
       C37.5 4.8 42.5 8.1 45.5 12
       C42.5 20.2 35.2 27.2 24 30
       C12.8 27.2 5.5 20.2 2.5 12 Z"
  />
  <path
    className="kiss-separation"
    d="M3.5 12.5
       C9.8 10.2 15.2 11.1 19.1 13
       C21.1 14 22.5 14.5 24 14.5
       C25.5 14.5 26.9 14 28.9 13
       C32.8 11.1 38.2 10.2 44.5 12.5"
  />
</svg>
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
          <button onClick={() => addToBag(product)}>
            ADD TO BAG +
          </button>
        </div>
      </div>
    </article>
  );
}

