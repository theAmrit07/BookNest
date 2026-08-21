import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BookCover from "../components/BookCover";

/**
 * Cart
 *
 * This page reads EVERYTHING it needs from useCart() — it never touches
 * CartContext directly, and it never needs props passed down from App.
 * That's the payoff of putting cart state in Context back in step 1: any
 * route, at any depth, can just ask for what it needs.
 *
 * Note what this component DOESN'T do: it doesn't check whether the user
 * is logged in before letting them click "Checkout". It just navigates to
 * /checkout — and /checkout itself is wrapped in <ProtectedRoute> in
 * App.jsx, which handles the "not logged in" case by redirecting to
 * /login. Keeping that check in one place (the route) instead of
 * repeating it here means Cart.jsx stays simple and can't get out of sync
 * with the actual auth rule.
 */
function Cart() {
  const { items, removeItem, setQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="row">
        <div className="cart__container">
          <div className="cart__empty">
            <p>Your cart is empty.</p>
            <Link to="/shop" className="product-detail__back">Browse Books →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="row">
      <div className="cart__container">
        <h1 className="shop__title">Your Cart</h1>

        {items.map((item) => (
          <div className="cart__item" key={item.id}>
            <BookCover book={item} className="cart__item--cover" titleClassName="" />
            <div>
              <Link to={`/shop/${item.id}`} className="cart__item--title">{item.title}</Link>
              <p className="cart__item--author">{item.author}</p>
            </div>
            <div className="cart__item--qty">
              <button
                className="cart__item--qtybtn"
                onClick={() => setQuantity(item.id, item.quantity - 1)}
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                className="cart__item--qtybtn"
                onClick={() => setQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <p className="cart__item--price">${(item.price * item.quantity).toFixed(2)}</p>
            <button className="cart__item--remove" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </div>
        ))}

        <div className="cart__summary">
          <p className="cart__summary--total">Subtotal: ${subtotal.toFixed(2)}</p>
          <button className="cart__checkout--btn" onClick={() => navigate("/checkout")}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
