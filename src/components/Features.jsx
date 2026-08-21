import shield from "../assets/shield.svg";

/**
 * Features
 *
 * The original HTML repeated near-identical markup six times, one block
 * per feature. In React, that repetition is a signal to pull the data out
 * into an array and map over it instead. This is one of the most common
 * "obviously React" patterns interviewers look for: don't copy-paste JSX,
 * generate it from data.
 */
const features = [
  {
    title: "Huge Selection",
    description: "Over 50,000 titles across fiction, non-fiction, and rare finds.",
  },
  {
    title: "Fast Delivery",
    description: "Most orders ship within 24 hours, with real-time tracking.",
  },
  {
    title: "Secure Checkout",
    description: "Your payment details are encrypted and never stored on our servers.",
  },
  {
    title: "Easy Returns",
    description: "Not the right fit? Return any book within 30 days, no questions asked.",
  },
  {
    title: "Member Discounts",
    description: "Sign up for early access to sales and exclusive member pricing.",
  },
  {
    title: "Reader Community",
    description: "Join book clubs, leave reviews, and get picks tailored to your taste.",
  },
];

function Features() {
  return (
    <section id="features">
      <div className="features__container row">
        <p className="features__subtitle">
          <span className="text--purple">FEATURES</span>
        </p>
        <h2 className="features__title">
          Why Readers Choose <span className="text--purple">BookNest.</span>
        </h2>
        <p className="features__description">
          We built BookNest around three things: a huge catalog, fast
          shipping, and a community that actually loves books.
        </p>
        <div className="features__showcase">
          {features.map((feature) => (
            <div className="feature" key={feature.title}>
              <div className="feature__imgcontainer">
                <img src={shield} className="feature__img" alt="" />
              </div>
              <div className="feature__textcontainer">
                <p className="feature__title">{feature.title}</p>
                <p className="feature__description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
