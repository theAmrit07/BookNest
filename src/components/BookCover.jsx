/**
 * BookCover
 * Shows a real cover image when `book.image` is set (Google Books usually
 * provides one). Falls back to the colored placeholder block for the rare
 * book with no cover art, so the layout never breaks either way.
 */
function BookCover({ book, className = "product-card__cover", titleClassName = "product-card__cover--title" }) {
  if (book.image) {
    return (
      <div className={className} style={{ padding: 0 }}>
        <img
          src={book.image}
          alt={`Cover of ${book.title}`}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    );
  }

  return (
    <div className={className} style={{ background: book.color }}>
      <p className={titleClassName}>{book.title}</p>
    </div>
  );
}

export default BookCover;
