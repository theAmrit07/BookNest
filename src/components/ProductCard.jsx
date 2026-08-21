import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BookCover from "./BookCover";

/**
 * ProductCard
 *
 * Two small pieces of local UI state worth noticing:
 * - `justAdded` is intentionally SEPARATE from the cart itself. It only
 *   controls a 1-second "Added ✓" flash on THIS card's button. It doesn't
 *   need to live in CartContext because no other component cares about it
 *   — a good rule of thumb: state stays as local as possible, and only
 *   moves up to Context when something else actually needs to read it.
 */
function ProductCard({ book }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(book);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1000);
  };

  return (
    <div className="product-card">
      <Link to={`/shop/${book.id}`}>
        <BookCover book={book} />
      </Link>
      <div className="product-card__body">
        <p className="product-card__genre">{book.genre}</p>
        <Link to={`/shop/${book.id}`} className="product-card__title">
          {book.title}
        </Link>
        <p className="product-card__author">{book.author}</p>
        <div className="product-card__footer">
          <p className="product-card__price">${book.price.toFixed(2)}</p>
          <button
            className={`product-card__addbtn ${justAdded ? "product-card__addbtn--added" : ""}`}
            onClick={handleAdd}
          >
            {justAdded ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
