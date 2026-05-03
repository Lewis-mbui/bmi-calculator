import { limitations } from "../data/data"
import LimitationCard from "./LimitationCard"

const LimitationsSection = () => {
  return (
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
  )
}

export default LimitationsSection