import resultImage from '../assets/images/image-man-eating.webp';


const ResultSection = () => {
  return (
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
  )
}

export default ResultSection