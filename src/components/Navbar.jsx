import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

/**
 * Navbar
 *
 * WHY THIS COMPONENT EXISTS:
 * In the original vanilla JS version, the mobile menu was controlled by two
 * global functions (openMenu / closeMenu) that directly mutated the DOM via
 * document.body.classList. That works, but it means "is the menu open?" is
 * stored invisibly in the DOM itself — nothing in the code tells you the
 * current state just by reading it.
 *
 * In React, we replace that with a single piece of state: `isMenuOpen`.
 * - true  -> menu is open
 * - false -> menu is closed
 *
 * Instead of directly touching the DOM, we just flip this boolean, and React
 * re-renders the JSX below to reflect it (see the conditional class name on
 * the backdrop div). This is the core mental shift from vanilla JS to React:
 * you stop asking "how do I change the DOM?" and start asking
 * "what should the UI look like for this state?"
 */
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = ["About", "Blog", "Pricing", "Contact Us"];

  return (
    <nav>
      <div className="nav__container">
        <Link to="/" className="logo__container">
          <img src={logo} className="logo" alt="" />
          BookNest
        </Link>

        <ul className="nav__link--list">
          <li className="nav__link">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="nav__link--anchor link__hover-effect link__hover-effect--purple"
              >
                {link}
              </a>
            ))}
            <Link
              to="/shop"
              className="nav__link--anchor link__hover-effect link__hover-effect--purple"
            >
              Shop
            </Link>
            <Link
              to="/cart"
              className="nav__link--anchor nav__link--anchor-left nav__cart--link link__hover-effect link__hover-effect--purple"
            >
              Cart
              {itemCount > 0 && <span className="nav__cart--badge">{itemCount}</span>}
            </Link>
            {isAuthenticated ? (
              <>
                <span className="nav__link--anchor nav__user--email">{user.email}</span>
                <button className="nav__link--anchor nav__logout--btn" onClick={logout}>
                  Log Out
                </button>
              </>
            ) : (
              <Link to="/login" className="nav__link--anchor nav__link--anchor-primary">
                Log In
              </Link>
            )}
          </li>
        </ul>

        <button className="nav__btn" onClick={openMenu}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>

        {/*
          IMPORTANT DETAIL (worth remembering for an interview):
          The original CSS rule is `.menu--open .menu__backdrop { ... }` —
          a DESCENDANT selector. That means "menu--open" must live on an
          ANCESTOR of menu__backdrop, not on menu__backdrop itself (the
          original vanilla JS put it on document.body, the ultimate ancestor
          of everything). If I'd put isMenuOpen's class directly on the
          menu__backdrop div, the CSS rule simply wouldn't match anything,
          and the menu would silently never appear — a classic "the class
          is there but nothing happens" bug. So we wrap the backdrop in a
          parent div that carries the class instead, preserving the exact
          same CSS relationship as the original.
        */}
        <div className={isMenuOpen ? "menu--open" : ""}>
          <div className="menu__backdrop">
            <div className="menu__button">
              <button className="nav__btn nav__btn--close" onClick={closeMenu}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              <div className="menu__backdrop--list">
                <div className="menu__backdrop--links">
                  {navLinks.map((link) => (
                    <a
                      key={link}
                      href="#"
                      className="menu__backdrop--link"
                      onClick={closeMenu}
                    >
                      {link}
                    </a>
                  ))}
                  <Link to="/shop" className="menu__backdrop--link" onClick={closeMenu}>
                    Shop
                  </Link>
                  <Link to="/cart" className="menu__backdrop--link" onClick={closeMenu}>
                    Cart {itemCount > 0 && `(${itemCount})`}
                  </Link>
                  {isAuthenticated ? (
                    <button
                      className="menu__backdrop--link nav__link--anchor-primary"
                      onClick={() => { logout(); closeMenu(); }}
                    >
                      Log Out ({user.email})
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      className="menu__backdrop--link nav__link--anchor-primary"
                      onClick={closeMenu}
                    >
                      Log In
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
