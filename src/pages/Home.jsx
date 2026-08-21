import Header from "../components/Header";
import Features from "../components/Features";
import QualityWork from "../components/QualityWork";
import Steps from "../components/Steps";
import Values from "../components/Values";
import Pricing from "../components/Pricing";

function Home() {
  return (
    <>
      <section id="landing-page">
        <Header />
      </section>
      <main>
        <Features />
        <QualityWork />
        <Steps />
        <Values />
        <Pricing />
      </main>
    </>
  );
}

export default Home;
