import { tips } from "../data/data"
import HealthTip from "./HealthTip"

const TipsSection = () => {
  return (
    <section className="tips">
      <div className="tips__wrapper wrapper">
        <ul className="tips__list" role="list">
          {tips.map((tip, index) => <HealthTip key={index} icon={tip.icon} title={tip.title} text={tip.text} />)}
        </ul>
      </div>
    </section>
  )
}

export default TipsSection;