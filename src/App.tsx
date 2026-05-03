import DetailsForm from "./components/DetailsForm";
import DetailsSummary from "./components/DetailsSummary";
import Header from "./components/Header";
import resultImage from "./assets/images/image-man-eating.webp";
import { limitations, tips } from "./data/data";
import genderIcon from "./assets/images/icon-gender.svg";
import HealthTip from "./components/HealthTip";
import LimitationCard from "./components/LimitationCard";


function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero__wrapper wrapper">
            <div className="hero__intro">
              <h1 className="hero__title">Body Mass Index Calculator</h1>
              <p className="hero__text">Better understand your weight in relation to your height using our
                body mass index (BM) calculator. While BMI is not the sole determinant
                of a healthy weight, it offers a valuable starting point to evaluate
                your overall health and well-being.</p>
            </div>
            <div className="details">
              <DetailsForm />
              <DetailsSummary />
            </div>
          </div>
        </section>

        <section className="result-section">
          <div className="result-section__wrapper wrapper">
            <img className="result__image" src={resultImage} alt="A man eating" />
            <div className="result__content">
              <h2 className="result__title">What your BMI result means</h2>
              <p className="result__text">A BMI range of 18.5 to 24.9 is considered a 'healthy weight.' Maintaining a
                healthy weight may lower your chances of experiencing health issues later on,
                such as obesity and type 2 diabetes. Aim for a nutritious diet with reduced
                fat and sugar content, incorporating ample fruits and vegetables. Additionally,
                strive for regular physical activity, ideally about 30 minutes daily for
                five days a week.</p>
            </div>
          </div>
        </section>

        <section className="tips">
          <div className="tips__wrapper wrapper">
            <ul className="tips__list" role="list">
              {tips.map((tip, index) => <HealthTip key={index} icon={tip.icon} title={tip.title} text={tip.text} />)}
            </ul>
          </div>
        </section>

        <section className="limitations">
          <div className="limitations__wrapper wrapper">
            <div className="limitations__content">
              <h2 className="limitations__title">Limitations of BMI</h2>
              <p className="limitations__text">Although BMI is often a practical indicator of healthy weight, it is not suited for
                every person. Specific groups should carefully consider their BMI outcomes, and in
                certain cases, the measurement may not be beneficial to use.</p>
            </div>
            {limitations.map((l, index) => <LimitationCard key={index} icon={l.icon} title={l.title} text={l.text} />)}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
