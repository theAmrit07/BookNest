import valuesImg from "../assets/values.svg";

function Values() {
  return (
    <section id="values">
      <div className="values__container row">
        <div className="values__info--wrapper">
          <p className="values__info--subtitle">VALUES</p>
          <h2 className="values__info--title">
            We Always Put <span className="text--purple">Readers First.</span>
          </h2>
          <p className="values__info--description">
            BookNest started as a shelf in a spare room. We've grown, but the
            rule hasn't changed: fair prices, honest recommendations, and no
            algorithm deciding what you should read.
          </p>
          <div className="values__info--benefits">
            <div className="values__info--affordability">
              <div className="values__title--container">
                <div className="values__dollar--container">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1.25rem"
                    height="1.25rem"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
                <p className="values__title-skill">Affordable</p>
              </div>
              <p className="values__container--description">
                We price to compete with the big platforms, not undercut authors.
              </p>
            </div>
            <div className="values__info--professionalism">
              <div className="values__title--container">
                <div className="values__briefcase--container">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1.25rem"
                    height="1.25rem"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                </div>
                <p className="values__title-skill">Curated Picks</p>
              </div>
              <p className="values__container--description">
                Every recommendation is reviewed by an actual reader on our team.
              </p>
            </div>
          </div>
          <button className="work__info--button">Learn More</button>
        </div>
        <div className="values__img--wrapper">
          <figure className="values__img--border">
            <img src={valuesImg} alt="" className="values__image" />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Values;
