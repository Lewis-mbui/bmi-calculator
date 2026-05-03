import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LimitationsSection from "./components/LimitationsSection";
import ResultSection from "./components/ResultSection";
import TipsSection from "./components/TipsSection";


function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ResultSection />
        <TipsSection />
        <LimitationsSection />
      </main>
    </>
  );
}

export default App;
