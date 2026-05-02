import DetailsForm from "./components/DetailsForm";
import DetailsSummary from "./components/DetailsSummary";
import Header from "./components/Header";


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
      </main>
    </>
  );
}

export default App;
