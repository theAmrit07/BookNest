/**
 * Mock book catalog.
 *
 * WHY THIS FILE EXISTS AS-IS:
 * When you're ready to hook up a real API, the goal is that ONLY this file
 * (or whatever replaces it) changes shape — every component below already
 * expects an array of objects matching this exact structure. So the swap
 * looks like:
 *
 *   // before (this file):
 *   import { books } from "../data/books";
 *
 *   // after (real API), inside a component:
 *   const [books, setBooks] = useState([]);
 *   useEffect(() => {
 *     fetch("https://your-api.com/books")
 *       .then((res) => res.json())
 *       .then(setBooks);
 *   }, []);
 *
 * As long as the API returns objects with these same field names, nothing
 * else in the app needs to change. Keep that in mind when you design the
 * API response shape later.
 */
export const genres = [
  "All",
  "Fiction",
  "Non-Fiction",
  "Sci-Fi",
  "Mystery",
  "Romance",
  "Biography",
];

export const books = [
  { id: 1, title: "The Silent Orchard", author: "Maren Costa", price: 14.99, genre: "Fiction", rating: 4.5, description: "A quiet family drama set across three generations of an apple farm.", color: "#6415ff" },
  { id: 2, title: "Neon Tide", author: "Devon Ashworth", price: 18.5, genre: "Sci-Fi", rating: 4.8, description: "A salvage crew stumbles onto a signal that shouldn't exist.", color: "#0ea5e9" },
  { id: 3, title: "The Last Ledger", author: "Priya Nataraj", price: 12.0, genre: "Mystery", rating: 4.2, description: "An auditor uncovers a decades-old fraud hidden in plain sight.", color: "#f97316" },
  { id: 4, title: "Where the Light Bends", author: "Ilse Van Dorn", price: 16.75, genre: "Romance", rating: 4.6, description: "Two architects, one competition, and a city that keeps bringing them back together.", color: "#ec4899" },
  { id: 5, title: "Ordinary Genius", author: "Marcus Webb", price: 22.0, genre: "Biography", rating: 4.9, description: "The untold story of the engineer who nearly gave up three times.", color: "#22c55e" },
  { id: 6, title: "Cartographies of Grief", author: "Noor Haddad", price: 15.25, genre: "Non-Fiction", rating: 4.4, description: "An essay collection on mapping loss across cultures.", color: "#8b5cf6" },
  { id: 7, title: "The Glass Algorithm", author: "Devon Ashworth", price: 19.99, genre: "Sci-Fi", rating: 4.3, description: "An AI trained on grief starts writing letters no one asked for.", color: "#0ea5e9" },
  { id: 8, title: "Six Ways to Vanish", author: "Priya Nataraj", price: 13.5, genre: "Mystery", rating: 4.1, description: "A disappearance, six suspects, and one detective who doesn't believe coincidences.", color: "#f97316" },
  { id: 9, title: "Late Bloom", author: "Rosa Feldt", price: 11.99, genre: "Romance", rating: 4.0, description: "It's never too late to fall in love with your own life first.", color: "#ec4899" },
  { id: 10, title: "The Weight of Small Things", author: "Maren Costa", price: 14.0, genre: "Fiction", rating: 4.7, description: "A short story collection about the objects we can't throw away.", color: "#6415ff" },
  { id: 11, title: "Built to Fail", author: "Marcus Webb", price: 20.5, genre: "Non-Fiction", rating: 4.5, description: "Why the best engineering teams plan for things to break.", color: "#8b5cf6" },
  { id: 12, title: "The Understudy's Diary", author: "Ilse Van Dorn", price: 17.0, genre: "Biography", rating: 4.2, description: "A decade backstage, told in the margins of a stage manager's notebook.", color: "#22c55e" },
];
