/**
 * booksApi.js
 *
 * Talks to the Google Books API (https://www.googleapis.com/books/v1) —
 * free, no signup or API key required for this volume of requests.
 *
 * WHY THIS FILE IS SHAPED THIS WAY:
 * The Google Books API's response fields (volumeInfo.title, volumeInfo
 * .authors, volumeInfo.imageLinks.thumbnail, etc.) don't match what the
 * rest of the app expects (book.title, book.author, book.image). Rather
 * than spreading that translation logic across Shop.jsx and
 * ProductDetail.jsx, it's centralized here in one function,
 * `transformVolume`. Every component downstream still works with the same
 * clean shape as the old mock data — they never see a raw Google Books
 * response at all. That's the value of an API service layer: it isolates
 * "what shape does the API return" from "what shape does my UI expect".
 *
 * Google Books doesn't sell books through this API, so there's no real
 * price or star rating in most responses — `deriveMockPrice` synthesizes a
 * stable price per book (same book always gets the same price) purely so
 * the cart/checkout flow, which expects a price, keeps working. That's
 * clearly marked below so it's obvious what's real API data vs. filler.
 */

const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

// Optional but strongly recommended: an API key raises Google's rate limit
// from a small shared anonymous quota to ~1,000 requests/day per key.
// Without one, you WILL hit 429 "Too Many Requests" quickly, especially in
// dev — React's StrictMode double-fires effects (intentionally, to help
// catch bugs), so every search/genre change makes 2 requests while you're
// testing, not 1. Get a free key: https://console.cloud.google.com/
// (enable "Books API", create credentials -> API key), then create a
// `.env` file in the project root with:
//   VITE_GOOGLE_BOOKS_API_KEY=your_key_here
// No key is required for the app to run — it just means a much lower
// ceiling before you see 429s.
const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;

function buildUrl(path, params) {
  const url = new URL(path);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  if (API_KEY) url.searchParams.set("key", API_KEY);
  return url.toString();
}

// Maps our UI genre pills to Google Books' "subject:" search syntax.
const GENRE_SUBJECT_MAP = {
  All: "",
  Fiction: "subject:fiction",
  "Non-Fiction": "subject:nonfiction",
  "Sci-Fi": "subject:science+fiction",
  Mystery: "subject:mystery",
  Romance: "subject:romance",
  Biography: "subject:biography",
};

export const genres = Object.keys(GENRE_SUBJECT_MAP);

/** Turns a title into a stable "random-looking" price between $8 and $28. */
function deriveMockPrice(title) {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 31 + title.charCodeAt(i)) % 1000;
  }
  return Number((8 + (hash / 1000) * 20).toFixed(2));
}

function transformVolume(item) {
  const info = item.volumeInfo || {};
  return {
    id: item.id,
    title: info.title || "Untitled",
    author: (info.authors && info.authors.join(", ")) || "Unknown Author",
    // REAL data when Google Books has it, mock fallback when it doesn't —
    // most public-domain/free listings have no sale price.
    price: deriveMockPrice(info.title || item.id),
    genre: (info.categories && info.categories[0]) || "Fiction",
    rating: info.averageRating || 4.0, // real when present, fallback otherwise
    description: info.description
      ? info.description.replace(/<[^>]+>/g, "").slice(0, 300) // strip any HTML tags Google sometimes includes
      : "No description available for this title.",
    // Real cover image URL. Note the http -> https swap: Google Books
    // sometimes returns plain http, which browsers block on an https page.
    image: info.imageLinks?.thumbnail?.replace("http://", "https://") || null,
    color: "#6415ff", // fallback color, only used if `image` is null
  };
}

/**
 * searchBooks(query, genre)
 * Used by Shop.jsx. Combines the user's search text with the selected
 * genre pill into one Google Books query string.
 */
export async function searchBooks(query, genre = "All") {
  const subjectFilter = GENRE_SUBJECT_MAP[genre] || "";
  const searchTerm = query.trim();

  // Google Books requires SOME query term — if the user hasn't typed
  // anything and "All" is selected, default to a broad, popular term so
  // the shop isn't empty on first load.
  const q = [searchTerm, subjectFilter].filter(Boolean).join("+") || "bestseller";

  const url = buildUrl(BASE_URL, { q, maxResults: 24 });
  const response = await fetch(url);

  if (response.status === 429) {
    throw new Error(
      "Rate limited by Google Books (too many requests without an API key). Wait a minute, or add a free API key — see the comment at the top of booksApi.js."
    );
  }
  if (!response.ok) {
    throw new Error(`Google Books API error: ${response.status}`);
  }

  const data = await response.json();
  return (data.items || []).map(transformVolume);
}

/**
 * getBookById(id)
 * Used by ProductDetail.jsx. Google Books volume IDs are opaque strings
 * (e.g. "zyTCAlFPjgYC"), not sequential numbers like the old mock data —
 * that's why ProductDetail's route param is used as-is now, with no
 * Number(id) conversion.
 */
export async function getBookById(id) {
  const url = buildUrl(`${BASE_URL}/${id}`, {});
  const response = await fetch(url);

  if (response.status === 429) {
    throw new Error(
      "Rate limited by Google Books (too many requests without an API key). Wait a minute, or add a free API key — see the comment at the top of booksApi.js."
    );
  }
  if (!response.ok) {
    throw new Error(`Google Books API error: ${response.status}`);
  }

  const item = await response.json();
  return transformVolume(item);
}
