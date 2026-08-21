import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBookById } from "../services/booksApi";
import { useCart } from "../context/CartContext";
import BookCover from "../components/BookCover";

/**
 * ProductDetail
 *
 * `id` from useParams() is now a Google Books volume ID (an opaque string
 * like "zyTCAlFPjgYC"), not a small sequential number like the old mock
 * data — so there's no Number(id) conversion anymore, and no "find in
 * array" — instead we fetch that one book directly by ID.
 *
 * Also note the [id] dependency on the effect below: if the user navigates
 * from one book's detail page directly to another (e.g. clicking a related
 * book link, if you add one later), React reuses the same ProductDetail
 * component instance rather than unmounting/remounting it — so without
 * `id` in the dependency array, the effect wouldn't re-run and the page
 * would keep showing the OLD book. This is a common React Router gotcha
 * worth remembering.
 */
function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setBook(null);

    getBookById(id)
      .then((result) => setBook(result))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(book);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return (
      <div className="row">
        <div className="product-detail">
          <p>Loading book details...</p>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="row">
        <div className="product-detail">
          <p>
            Couldn't load this book{error ? `: ${error}` : ""}.{" "}
            <Link to="/shop">Back to shop</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="row">
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 0 0" }}>
        <Link to="/shop" className="product-detail__back">← Back to Shop</Link>
      </div>
      <div className="product-detail">
        <div className="product-detail__cover">
          <BookCover
            book={book}
            className="product-detail__cover"
            titleClassName="product-detail__cover--title"
          />
        </div>
        <div>
          <p className="product-detail__genre">{book.genre}</p>
          <h1 className="product-detail__title">{book.title}</h1>
          <p className="product-detail__author">by {book.author}</p>
          <p className="product-detail__price">${book.price.toFixed(2)}</p>
          <p className="product-detail__description">{book.description}</p>

          <div className="product-detail__qty">
            <button
              className="product-detail__qty--btn"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span>{quantity}</span>
            <button
              className="product-detail__qty--btn"
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>

          <button
            className={`product-detail__addbtn ${added ? "product-detail__addbtn--added" : ""}`}
            onClick={handleAdd}
          >
            {added ? "Added to Cart ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
