import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  const navigate = useNavigate();
  const { addToBag, toggleWishlist, isWishlisted } = useShop();

  const product = products.find(item => item.id === id);
  const [quantity, setQuantity] = useState(1);
  const [pin, setPin] = useState("");
  const [pinMessage, setPinMessage] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  if (loading) return <main className="pd-not-found"><h1>Loading product...</h1></main>;
  if (error) return <main className="pd-not-found"><h1>Unable to load products</h1><p>{error}</p></main>;
  if (!product) {
    return (
      <main className="pd-not-found">
        <span>OVX BEAUTY</span>
        <h1>Product not found.</h1>
        <p>This product may have been moved or is no longer available.</p>
        <Link to="/">RETURN TO HOME</Link>
      </main>
    );
  }

  const images = product.gallery?.length
    ? product.gallery
    : [product.image];

  const saved = isWishlisted(product.id);
  const related = products
    .filter(item => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  const money = value => `₹${value.toLocaleString("en-IN")}`;

  function handleAdd() {
    addToBag(product, quantity);
  }

  function handleBuyNow() {
    addToBag(product, quantity);
    navigate("/bag");
  }

  function checkPin() {
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      setPinMessage("Please enter a valid 6-digit PIN code.");
      return;
    }

    setPinMessage("PIN code format accepted. Live delivery availability is not connected yet.");
  }

  return (
    <main className="pd-page">
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={product.category === "lipstick" || product.category === "lipliner" || product.category === "bundle" ? "/lips" : "/"}>
          {product.category}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="pd-main">
        <div className="pd-gallery">
          <div className="pd-thumbnails">
            {images.map((image, index) => (
              <button
                key={image + index}
                className={activeImage === index ? "active" : ""}
                onClick={() => setActiveImage(index)}
                aria-label={`View product image ${index + 1}`}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>

          <div className="pd-main-image">
            <img src={images[activeImage]} alt={product.name} />
            {product.regularPrice && (
              <span className="pd-sale-tag">SPECIAL SET PRICE</span>
            )}
          </div>
        </div>

        <div className="pd-information">
          <span className="pd-eyebrow">OVX BEAUTY · {product.category.toUpperCase()}</span>
          <h1>{product.name}</h1>

          <div className="pd-price">
            <strong>{money(product.price)}</strong>
            {product.regularPrice && (
              <>
                <del>{money(product.regularPrice)}</del>
                <span>15% OFF</span>
              </>
            )}
          </div>

          <p className="pd-description">{product.description}</p>

          {product.design && (
            <div className="pd-option">
              <span>DESIGN</span>
              <strong>{product.design}</strong>
            </div>
          )}

          {product.shade && (
            <div className="pd-option">
              <span>SHADE</span>
              <strong>{product.shade}</strong>
              {product.colour && (
                <span
                  className="pd-colour-swatch"
                  style={{ backgroundColor: product.colour }}
                />
              )}
            </div>
          )}

          <div className="pd-quantity-row">
            <span>QUANTITY</span>
            <div className="pd-quantity-control">
              <button
                onClick={() => setQuantity(value => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
              >−</button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(value => Math.min(10, value + 1))}
                aria-label="Increase quantity"
              >+</button>
            </div>
          </div>

          <div className="pd-actions">
            <button className="pd-add-button" onClick={handleAdd}>
              ADD TO BAG
            </button>
            <button className="pd-buy-button" onClick={handleBuyNow}>
              BUY NOW
            </button>
            <button
              className={`pd-wishlist-button ${saved ? "saved" : ""}`}
              onClick={() => toggleWishlist(product)}
              aria-label="Add to wishlist"
            >
              {saved ? "♥" : "♡"}
            </button>
          </div>

          <div className="pd-delivery">
            <span>CHECK DELIVERY INFORMATION</span>
            <div className="pd-pin-row">
              <input
                value={pin}
                onChange={event => {
                  setPin(event.target.value.replace(/\D/g, "").slice(0, 6));
                  setPinMessage("");
                }}
                placeholder="Enter 6-digit PIN code"
                inputMode="numeric"
                maxLength={6}
              />
              <button onClick={checkPin}>CHECK</button>
            </div>
            {pinMessage && <p>{pinMessage}</p>}
          </div>

          <div className="pd-service-notes">
            <div><span>01</span> Secure shopping experience</div>
            <div><span>02</span> Product details and shade information</div>
            <div><span>03</span> Shopping bag and wishlist support</div>
          </div>
        </div>
      </section>

      <section className="pd-description-section">
        <div className="pd-section-heading">
          <span>THE OVX PRODUCT EDIT</span>
          <h2>Details matter.</h2>
        </div>

        <div className="pd-detail-columns">
          <article>
            <span>01 / DESCRIPTION</span>
            <h3>About this product</h3>
            <p>{product.description}</p>
            <p>
              Discover the {product.name} from the OVX Beauty collection.
              Explore its design, product image and listed shade details before purchasing.
            </p>
          </article>

          <article>
            <span>02 / PRODUCT INFORMATION</span>
            <h3>Product specifications</h3>
            <p>Collection: OVX Beauty</p>
            <p>Category: {product.category}</p>
            {product.shade && <p>Shade: {product.shade}</p>}
            {product.design && <p>Design: {product.design}</p>}
            <p>Product ID: {product.id}</p>
          </article>

          <article>
            <span>03 / HOW TO USE</span>
            <h3>Usage information</h3>
            <p>
              Follow the usage instructions supplied on the product packaging.
              Product-specific application instructions have not yet been provided.
            </p>
          </article>

          <article>
            <span>04 / INGREDIENTS</span>
            <h3>Ingredient information</h3>
            <p>
              A verified ingredient list has not yet been supplied for this product.
              Please refer to the product packaging for the complete ingredient declaration.
            </p>
          </article>
        </div>
      </section>

      <section className="pd-reviews">
        <span>YOUR EXPERIENCE MATTERS</span>
        <h2>Customer reviews</h2>
        <p>There are no published customer reviews for this product yet.</p>
      </section>

      {related.length > 0 && (
        <section className="pd-related">
          <div className="pd-section-heading">
            <span>COMPLETE YOUR COLLECTION</span>
            <h2>You may also love.</h2>
          </div>
          <div className="pd-related-grid">
            {related.map(item => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}


