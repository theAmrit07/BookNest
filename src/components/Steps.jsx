import stepsImg from "../assets/steps.png";

const steps = [
  {
    number: "01",
    title: "Create an Account",
    description: "Sign up in seconds with your email, Google, or Facebook.",
  },
  {
    number: "02",
    title: "Browse & Pick",
    description: "Search by genre, author, or mood — filter until you find the one.",
  },
  {
    number: "03",
    title: "Checkout & Enjoy",
    description: "Pay securely and track your order until it lands on your doorstep.",
  },
];

function Steps() {
  return (
    <section className="steps">
      <div className="steps__container row">
        <div className="steps__img--wrapper">
          <figure className="steps__img--border">
            <img src={stepsImg} alt="Steps to order a book" className="steps__image" />
          </figure>
        </div>
        <div className="steps__info--wrapper">
          <p className="steps__info--subtitle">HOW IT WORKS</p>
          <h2 className="steps__info--title">
            Easy to <span className="text--purple">Get Started.</span>
          </h2>
          <ul className="steps__info--steps">
            {steps.map((step) => (
              <li className="steps" key={step.number}>
                <div className="steps__number">
                  <p className="steps__number--title">{step.number}</p>
                </div>
                <div className="steps__instructions">
                  <p className="steps__instructions--title">{step.title}</p>
                  <p className="steps__instructions--description">{step.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Steps;
