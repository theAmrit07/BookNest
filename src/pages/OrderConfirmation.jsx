import { Link } from "react-router-dom";

function OrderConfirmation() {
  return (
    <div className="row">
      <div className="cart__container">
        <div className="cart__empty">
          <p style={{ fontSize: "2rem", marginBottom: "8px" }}>✓</p>
          <h1 className="shop__title">Order Placed!</h1>
          <p>Thanks for your order — a confirmation would normally be sent to your email.</p>
          <Link to="/shop" className="product-detail__back">Continue Shopping →</Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
