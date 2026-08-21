import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * ProtectedRoute
 *
 * Wraps a page element. If the user isn't logged in, it renders a
 * <Navigate> instead of the page — this is React Router's way of doing a
 * redirect from inside a component (nothing to do with the browser's
 * navigation, no page reload).
 *
 * `state={{ from: location }}` tags the redirect with "here's where they
 * were trying to go" — Login.jsx reads this back out to send the user
 * to /checkout (not just "/") after they log in. See Login.jsx's comment
 * for the other half of this.
 *
 * The `loading` check below exists because of Firebase specifically: on
 * page refresh, AuthContext briefly doesn't know yet whether you're
 * logged in — it's waiting on Firebase to confirm. Without this check, a
 * logged-in user refreshing on /checkout would see `isAuthenticated` as
 * false for a split second and get redirected to /login every time,
 * before Firebase had a chance to say "actually, you're logged in."
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p style={{ textAlign: "center", padding: "80px 0" }}>Loading...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;