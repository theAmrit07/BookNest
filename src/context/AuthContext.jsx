import { createContext, useContext, useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase";

/**
 * AuthContext — now backed by real Firebase Authentication.
 *
 * Same Context + hook shape as before (useAuth(), isAuthenticated, user,
 * login, logout) — every component that already calls useAuth()
 * (ProtectedRoute, Navbar, Checkout) keeps working completely unchanged.
 * Only the INSIDE of this file changed.
 *
 * THE BIG NEW CONCEPT: onAuthStateChanged
 * Firebase keeps the user's session alive across page refreshes on its
 * own (it stores a token in the browser). `onAuthStateChanged` is how we
 * find out about that — it's a listener that fires immediately with
 * whatever the current logged-in state is (null if logged out, a user
 * object if logged in), AND fires again automatically any time that
 * changes (login, logout, or Firebase silently restoring a session on
 * page load). That's why `loading` exists below: for a brief moment on
 * first page load, we genuinely don't know yet if the user is logged in
 * — Firebase hasn't reported back. Rendering the app before that check
 * completes could flash a "logged out" navbar for a split second even for
 * someone who's actually still logged in.
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // unsubscribe is a cleanup function Firebase gives us — calling it
    // stops listening. We return it from useEffect so React calls it
    // automatically if AuthProvider ever unmounts (it won't, in practice,
    // since it wraps the whole app — but it's the correct pattern for any
    // subscription set up inside useEffect).
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  /**
   * login(email, password)
   * Real Firebase sign-in. Throws on failure (wrong password, no such
   * account, etc.) — Login.jsx catches that and shows the message to the
   * user instead of silently failing.
   */
  const login = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
    // No need to manually setUser here — onAuthStateChanged above fires
    // automatically the moment Firebase confirms the sign-in, and updates
    // `user` for us. This is a common point of confusion: you don't set
    // auth state yourself, you just ask Firebase to change it and let the
    // listener react.
  };

  /**
   * signup(email, password)
   * Creates a brand new account. Same "don't setUser manually" logic as
   * login — onAuthStateChanged handles it.
   */
  const signup = async (email, password) => {
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = () => signOut(auth);

  const value = {
    user,
    isAuthenticated: user !== null,
    loading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an <AuthProvider>");
  }
  return context;
}