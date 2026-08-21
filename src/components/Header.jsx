import { useState } from "react";
import landingImg from "../assets/landing-img.svg";
import ourCustomers from "../assets/our-customers.png";

/**
 * Header (hero section)
 *
 * The email input below is a good example of a "controlled component" —
 * one of the first React patterns worth being able to explain clearly.
 * In plain HTML, an <input> holds its own value internally and you'd read
 * it out with document.querySelector when needed. In React, we instead
 * store the value in state (`email`) and feed it back into the input's
 * `value` prop — React becomes the single source of truth for what's in
 * the box, not the DOM. That's what "controlled" means here.
 */
function Header() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app this would call an API. For now we just prove the
    // state is wired up correctly.
    alert(`Thanks! We'll send new release alerts to ${email}`);
    setEmail("");
  };

  return (
    <header>
      <div className="header__container row">
        <div className="header__description">
          <h1 className="header__description--title">
            Your Next Great Read <span className="text--purple">Starts Here.</span>
          </h1>
          <p className="header__description--subtitle">
            Thousands of titles across every genre, delivered fast. Curated
            picks, honest reviews, and a home for readers who can never have
            too many books.
          </p>
          <form className="header__description--cta" onSubmit={handleSubmit}>
            <input
              className="header__description--input"
              placeholder="Your E-mail Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="header__description--ctabtn" type="submit">
              Get Started
            </button>
          </form>
          <div className="header__description--ourcustomers">
            <p className="header__description--imgtitle">AS FEATURED IN</p>
            <figure className="header__description--img">
              <img
                src={ourCustomers}
                className="header__description--customersimg"
                alt="Publications that have featured BookNest"
              />
            </figure>
          </div>
        </div>
        <div className="header__img">
          <figure className="header__img--wrapper">
            <img
              src={landingImg}
              className="header__img--picture"
              alt="Illustration of a person reading at a desk"
            />
          </figure>
        </div>
      </div>
    </header>
  );
}

export default Header;
