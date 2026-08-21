import qualityWork from "../assets/quality-work.png";

function QualityWork() {
  return (
    <section id="quality-work">
      <div className="work__container row">
        <div className="work__info--wrapper">
          <p className="work__info--subtitle">CURATED WITH CARE</p>
          <h2 className="work__info--title">
            Every Title Hand-Picked by <span className="text--purple">Real Readers.</span>
          </h2>
          <p className="work__info--description">
            Our editorial team reads before we list. No filler, no padding —
            just books worth your time, organized so you can actually find
            what you're looking for instead of scrolling forever.
          </p>
          <button className="work__info--button">Learn More</button>
        </div>
        <div className="work__img--wrapper">
          <figure className="work__img--border">
            <img src={qualityWork} alt="Bookshelf curated by BookNest editors" className="work__image" />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default QualityWork;
