import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Login
 *
 * Now does real Firebase sign-in/sign-up instead of always succeeding.
 * Two things changed from the mock version:
 *
 * 1. It's now ASYNC and can FAIL — Firebase might reject the login
 *    (wrong password, no such account, weak password on signup, etc.).
 *    `error` state holds that message; `submitting` disables the button
 *    while the request is in flight so a slow connection can't cause a
 *    double-submit.
 *
 * 2. One form now does double duty: login AND signup, toggled by
 *    `isSignup`. Firebase's `createUserWithEmailAndPassword` requires a
 *    password of at least 6 characters — that's a Firebase-enforced rule,
 *    not something this code decided.
 *
 * The "redirect back to where you came from" trick is unchanged from
 * before — see the `redirectTo` line below.
 */
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (isSignup) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      // Firebase error codes look like "auth/wrong-password" or
      // "auth/email-already-in-use" — this turns the handful you're most
      // likely to hit into plain English. Anything not listed falls back
      // to Firebase's own message, which is still readable, just less
      // polished.
      const friendlyMessages = {
        "auth/wrong-password": "Incorrect password.",
        "auth/user-not-found": "No account found with that email.",
        "auth/email-already-in-use": "An account with that email already exists.",
        "auth/weak-password": "Password must be at least 6 characters.",
        "auth/invalid-email": "That doesn't look like a valid email address.",
        "auth/invalid-credential": "Incorrect email or password.",
      };
      setError(friendlyMessages[err.code] || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="row">
      <div className="auth__container">
        <h1 className="shop__title">{isSignup ? "Create Account" : "Log In"}</h1>
        <p className="auth__subtitle">
          {location.state?.from
            ? "Log in to continue to checkout."
            : "Welcome to BookNest."}
        </p>

        <form className="auth__form" onSubmit={handleSubmit}>
          <label className="auth__label">
            Email
            <input
              className="auth__input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="auth__label">
            Password
            <input
              className="auth__input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              minLength={6}
              required
            />
          </label>

          {error && (
            <p style={{ color: "#ef4444", fontSize: "0.85rem" }}>{error}</p>
          )}

          <button className="auth__submit" type="submit" disabled={submitting}>
            {submitting ? "Please wait..." : isSignup ? "Sign Up" : "Log In"}
          </button>
        </form>

        <p className="auth__note">
          {isSignup ? "Already have an account?" : "Need an account?"}{" "}
          <button
            onClick={() => { setIsSignup(!isSignup); setError(null); }}
            style={{ background: "none", border: "none", color: "#6415ff", fontWeight: 600, cursor: "pointer", padding: 0 }}
          >
            {isSignup ? "Log in" : "Sign up"}
          </button>
          {" · "}
          <Link to="/shop">Back to shop</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;