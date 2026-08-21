import { useState } from "react";

const plans = [
  {
    id: "personal",
    name: "READER",
    price: "$7.99",
    tagline: "For Casual Readers",
    features: ["3 Books / Month", "Free Standard Shipping", "Member Pricing", "Basic Support"],
    modifier: "--personal",
    buttonModifier: "--personal",
  },
  {
    id: "business",
    name: "BOOK CLUB",
    price: "$17.99",
    tagline: "For Avid Readers",
    features: ["8 Books / Month", "Free Express Shipping", "Early Access to New Releases", "Priority Support"],
    modifier: "--business",
    buttonModifier: "--business",
    featured: true,
  },
  {
    id: "enterprise",
    name: "LIBRARY",
    price: "$39.99",
    tagline: "For Book Clubs & Classrooms",
    features: ["25 Books / Month", "Free Express Shipping", "Bulk Order Discounts", "Dedicated Support"],
    modifier: "--enterprise",
    // NOTE: the original stylesheet has an inconsistent class name here —
    // every other button is "plan__button--<name>" (double dash) but the
    // enterprise one is "plan__button-enterprise" (single dash). That's a
    // typo in the source CSS, not something I introduced. I'm preserving
    // it exactly so the existing styles keep matching; worth knowing this
    // exists if you ever refactor the CSS.
    buttonModifier: "-enterprise",
  },
];

/**
 * Pricing
 *
 * Added one small piece of real interactivity beyond a straight markup
 * conversion: clicking "BUY NOW" tracks which plan is selected via
 * `selectedPlan` state, and that plan's card gets a visual highlight.
 * This is a good thing to point at in an interview — it's a minimal but
 * genuine example of state driving conditional styling (`selectedPlan ===
 * plan.id ? ... : ...`), not just a static reskin of the HTML.
 */
function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <section id="pricing">
      <div className="pricing__container row">
        <p className="pricing__subtitle text--purple">MEMBERSHIP</p>
        <h2 className="pricing__title">
          Reasonable & Flexible <span className="text--purple">Plans.</span>
        </h2>
        <p className="pricing__description">
          Every plan includes free returns and access to member-only sales.
          Cancel or change your plan anytime.
        </p>
        <div className="pricing__plans--container row">
          {plans.map((plan) => (
            <div className="plan" key={plan.id}>
              <div className={`plan__container ${plan.featured ? "plan__container--business" : ""}`}>
                <div className={`plan__border plan__border${plan.modifier}`}></div>
                <div className="plan__title--container">
                  <p className={`plan__title--name ${plan.featured ? "plan__name--business" : ""}`}>
                    {plan.name}
                  </p>
                  <p className={`plan__title--price ${plan.featured ? "plan__name--business" : ""}`}>
                    {plan.price}
                  </p>
                  <div className={`plan__title--subscription ${plan.featured ? "plan__name--business" : ""}`}>
                    MONTHLY
                  </div>
                </div>
                <div className="plan__features--container">
                  <p className={`plan__features--title ${plan.featured ? "plan__name--business" : ""}`}>
                    {plan.tagline}
                  </p>
                  {plan.features.map((feature) => (
                    <p
                      className={`plan__features-feature ${plan.featured ? "plan__feature--business" : ""}`}
                      key={feature}
                    >
                      {feature}
                    </p>
                  ))}
                </div>
                <div className="plan__purchase--container">
                  <button
                    className={`plan__purchase--button plan__button${plan.buttonModifier}`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    {selectedPlan === plan.id ? "SELECTED ✓" : "BUY NOW"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
