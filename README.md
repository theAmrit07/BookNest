# BookNest

A full-featured bookstore web app built with React. Browse and search a live book catalog, manage a cart, sign in with email or Google, and complete a checkout flow.

**[Live Demo](#)** · **[Report a Bug](#)**

## Features

- Live book catalog powered by the Google Books API — search by title, author, or keyword
- Genre filtering and sorting (price, rating, relevance)
- Persistent cart with quantity management
- Authentication via Firebase (email/password and Google sign-in)
- Protected checkout flow with order summary
- Fully responsive design

## Tech Stack

- React 18 + Vite
- React Router for client-side routing
- Firebase Authentication for user accounts
- Google Books API for catalog data
- Plain CSS (no framework)

## Project Structure

```
src/
├── assets/            Images and icons
├── components/         Reusable UI components (Navbar, ProductCard, ProtectedRoute, etc.)
├── context/            Global state (CartContext, AuthContext)
├── pages/              Route-level pages (Shop, Cart, Checkout, Login, etc.)
├── services/           API layer (booksApi.js)
├── firebase.js         Firebase initialization
├── App.jsx             Route definitions
└── main.jsx            App entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Email/Password and Google sign-in enabled
- (Optional) A Google Books API key for a higher rate limit

### Installation

```bash
git clone https://github.com/your-username/booknest.git
cd booknest
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_GOOGLE_BOOKS_API_KEY=your_google_books_api_key

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Run Locally

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Routes

| Path | Description | Auth Required |
|---|---|:---:|
| `/` | Landing page | |
| `/shop` | Product catalog with search, filter, and sort | |
| `/shop/:id` | Book detail page | |
| `/cart` | Shopping cart | |
| `/login` | Sign in / sign up | |
| `/checkout` | Order summary and payment | Yes |
| `/order-confirmation` | Order confirmation | |

## Roadmap

- Order history via Firestore
- Persist cart across sessions
- Real payment integration (Stripe)
- Backend catalog (Django REST Framework)

## License

MIT# BookNest
