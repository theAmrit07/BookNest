import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

/**
 * Checkout
 *
 * Only ever rendered for a logged-in user — App.jsx wraps this route in
 * <ProtectedRoute>, so by the time this component runs, `user` is
 * guaranteed to exist. That's why there's no "if not logged in" check
 * inside this file: that concern is handled once, at the routing layer,
 * not repeated in every page that needs it.
 *
 * PAYMENT HERE IS ENTIRELY FAKE. Card fields are plain controlled inputs
 * with light formatting — nothing is sent anywhere, no real validation
 * (Luhn check, expiry check) is done, and no card data should ever be
 * handled this way in a real app. Real card collection should go through
 * a provider's hosted fields (e.g. Stripe Elements) so raw card numbers
 * never touch your own code — that's both a security requirement and
 * usually a compliance one (PCI DSS). This is here purely so the checkout
 * flow feels complete end-to-end; swap `handlePlaceOrder` for a real
 * payment-provider call when you wire this up for real.
 */
function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPlacingOrder(true);
    // Simulated network delay so the loading state is visible — a real
    // version awaits an actual payment API call here instead of setTimeout.
    setTimeout(() => {
      clearCart();
      navigate("/order-confirmation", { replace: true });
    }, 1200);
  };

  if (items.length === 0) {
    return (
      <div className="row">
        <div className="cart__container">
          <div className="cart__empty">
            <p>Your cart is empty — nothing to check out.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="row">
      <div className="checkout__container">
        <h1 className="shop__title">Checkout</h1>
        <p className="auth__subtitle">Logged in as {user.email}</p>

        <div className="checkout__grid">
          <form className="checkout__payment" onSubmit={handlePlaceOrder}>
            <h2 className="checkout__section--title">Payment Details</h2>

            <label className="auth__label">
              Card Number
              <input
                className="auth__input"
                type="text"
                inputMode="numeric"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                maxLength={19}
                required
              />
            </label>

            <div className="checkout__payment--row">
              <label className="auth__label">
                Expiry
                <input
                  className="auth__input"
                  type="text"
                  inputMode="numeric"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  maxLength={5}
                  required
                />
              </label>
              <label className="auth__label">
                CVV
                <input
                  className="auth__input"
                  type="text"
                  inputMode="numeric"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                  maxLength={3}
                  required
                />
              </label>
            </div>

            <p className="checkout__disclaimer">
              🔒 This is a demo checkout — no real payment is processed and no
              card details are stored or transmitted.
            </p>

            <button className="cart__checkout--btn" type="submit" disabled={placingOrder}>
              {placingOrder ? "Placing Order..." : `Pay $${subtotal.toFixed(2)}`}
            </button>
          </form>

          <div className="checkout__summary">
            <h2 className="checkout__section--title">Order Summary</h2>
            {items.map((item) => (
              <div className="checkout__summary--row" key={item.id}>
                <span>{item.title} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="checkout__summary--row checkout__summary--total">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
