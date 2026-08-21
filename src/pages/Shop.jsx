import { useState, useEffect, useMemo } from "react";
import { searchBooks, genres } from "../services/booksApi";
import ProductCard from "../components/ProductCard";

/**
 * Shop
 *
 * The book list now comes from a real API call instead of a static import
 * — three things that didn't exist before become necessary:
 *
 * 1. LOADING STATE — a fetch takes real time (network latency), unlike
 *    reading a local array which is instant. Without `loading`, the page
 *    would flash "0 books found" for a moment before results arrive.
 *
 * 2. ERROR STATE — a fetch can fail (network down, API down, bad
 *    response). Mock data never failed, so this case genuinely didn't
 *    exist in the old version.
 *
 * 3. DEBOUNCING THE SEARCH — with local data, filtering on every keystroke
 *    was free. Now every keystroke would trigger a real network request.
 *    Typing "harry potter" would fire 12 API calls, one per letter, most
 *    of them wasted. The `useEffect` below waits 500ms after the user
 *    stops typing before actually calling the API — that's what the
 *    setTimeout / clearTimeout pair is doing.
 */
function Shop() {
  const [searchInput, setSearchInput] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [books, setBooks] = useState([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    // This timer is the debounce: every time searchInput or activeGenre
    // changes, React re-runs this effect, which FIRST clears any pending
    // timer from the previous run (the cleanup function below), then
    // starts a fresh one. Only the last keystroke's timer ever survives
    // long enough to actually fire.
    const timer = setTimeout(() => {
      searchBooks(searchInput, activeGenre)
        .then((results) => setBooks(results))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, 500);

    // Cleanup: runs before the NEXT effect call, or when Shop unmounts.
    // Cancels the stale timer so it never fires with an outdated search.
    return () => clearTimeout(timer);
  }, [searchInput, activeGenre]);

  // Sorting is purely client-side — it works on whatever the API already
  // returned, no new request needed. Kept separate from the fetch effect
  // above on purpose: changing the sort order should never re-trigger a
  // network call.
  const sortedBooks = useMemo(() => {
    if (sortBy === "relevance") return books;
    const copy = [...books];
    switch (sortBy) {
      case "price-asc":
        copy.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        copy.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        copy.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return copy;
  }, [books, sortBy]);

  return (
    <div className="row">
      <div className="shop__container">
        <div className="shop__header">
          <h1 className="shop__title">Shop All Books</h1>
          <p>
            {loading ? "Searching..." : `${books.length} books found`}
            {" "}· powered by Google Books
          </p>

          <div className="shop__controls">
            <input
              className="shop__search"
              type="text"
              placeholder="Search by title, author, or keyword..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <select
              className="shop__select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>

          <div className="shop__genre--pills">
            {genres.map((genre) => (
              <button
                key={genre}
                className={`shop__genre--pill ${
                  activeGenre === genre ? "shop__genre--pill--active" : ""
                }`}
                onClick={() => setActiveGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="shop__empty">
            <p>Couldn't load books right now: {error}. Try again in a moment.</p>
          </div>
        )}

        {!error && !loading && sortedBooks.length === 0 && (
          <div className="shop__empty">
            <p>No books found. Try a different search or genre.</p>
          </div>
        )}

        {!error && sortedBooks.length > 0 && (
          <div className="shop__grid">
            {sortedBooks.map((book) => (
              <ProductCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Shop;
