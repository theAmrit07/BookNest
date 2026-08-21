import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

/**
 * firebase.js
 *
 * All six values below come from YOUR Firebase project (Console → Project
 * Settings → General → "Your apps" → the web app you registered). They're
 * read from environment variables rather than hardcoded here so the actual
 * key values live only in your .env file — which is git-ignored — not in
 * source code that could end up in a public repo.
 *
 * Note: Firebase's config values (unlike a typical secret API key) are
 * meant to be visible in client-side code — they identify your project,
 * they don't grant access by themselves. Firebase's real security boundary
 * is server-side (Firestore/Auth rules), not keeping this object secret.
 * Still, using env vars here is good practice and keeps this file
 * consistent with how booksApi.js already handles its key.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

// This is what AuthContext.jsx imports and uses for every login/signup/
// logout call — one shared Firebase Auth instance for the whole app.
export const auth = getAuth(app);