import useBiometrics from "../hooks/useBiometrics";
import getBmi from "../utils/getBmi";

const DetailsSummary = () => {
  const { state } = useBiometrics();
  const bmi = getBmi(state);
  console.log(bmi);


  return (
    <div className="details__summary">
      {!bmi && <div className="details__prompt">
        <h2 className="prompt-title small">Welcome!</h2>
        <p>Enter your height and weight and you'll see your BMI result here</p>
      </div>}
      {bmi && <div className="details__result">
        <div className="bmi">
          <p>Your BMI is...</p>
          <p className="bmi-val">{bmi.bmi}</p>
        </div>
        <div className="bmi-details">
          <p>Your BMI suggests you're {bmi.desc} weight. Your ideal weight is between <span className="text-bold">{bmi.least}kgs - {bmi.highest}kgs.</span></p>
        </div>
      </div>}
    </div>
  )
}

export default DetailsSummary