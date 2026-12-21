import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Bag() {
  const {
    bag,
    removeFromBag,
    changeQuantity,
    subtotal,
    discount,
    total
  } = useShop();

  if (!bag.length) {
    return (
      <main className="empty-shop-page">
        <span>OVX SHOPPING BAG</span>
        <h1>Your bag is waiting.</h1>
        <p>Discover something beautiful.</p>
        <Link to="/lips" className="luxury-link">EXPLORE THE LIP COLLECTION ↗</Link>
      </main>
    );
  }

  return (
    <main className="bag-page">
      <div className="bag-heading">
        <span>YOUR SELECTION</span>
        <h1>Shopping Bag</h1>
        <p>{bag.length} different product(s)</p>
      </div>

      <div className="bag-layout">
        <div className="bag-items">
          {bag.map(item => (
            <article className="bag-item" key={item.id}>
              <div className="bag-item-image">
                {item.image && <img src={item.image} alt={item.name} />}
              </div>

              <div className="bag-item-info">
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <strong>₹{item.price.toLocaleString("en-IN")}</strong>

                <div className="quantity-control">
                  <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                </div>

                <button
                  className="remove-item"
                  onClick={() => removeFromBag(item.id)}
                >
                  REMOVE
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="bag-summary">
          <span>ORDER SUMMARY</span>
          <h2>Your total</h2>

          <div><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div>

          {discount > 0 && (
            <div className="discount-row">
              <span>Four-lipstick offer · 15%</span>
              <strong>−₹{discount.toLocaleString("en-IN")}</strong>
            </div>
          )}

          <div className="bag-total">
            <span>Total</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>

          {discount > 0 ? (
            <p className="offer-message">Your four-lipstick discount has been applied.</p>
          ) : (
            <p className="offer-message">Buy four lipsticks to unlock 15% off their combined price.</p>
          )}

          <button className="checkout-button" disabled>
            CHECKOUT — PAYMENT NOT CONNECTED
          </button>
        </aside>
      </div>
    </main>
  );
}
