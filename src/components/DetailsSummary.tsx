const DetailsSummary = () => {
  const hasResults = false;

  return (
    <div className="details__summary">
      {!hasResults && <div className="details__prompt">
        <h2 className="prompt-title small">Welcome!</h2>
        <p>Enter your height and weight and you'll see your BMI result here</p>
      </div>}
      {hasResults && <div className="details__result">
        <div className="bmi">
          <p>Your BMI is...</p>
          <p className="bmi-val">23.4</p>
        </div>
        <div className="bmi-details">
          <p>Your BMI suggests you're a healthy weight. Your ideal weight is between <span className="text-bold">63.3kgs - 85.2kgs.</span></p>
        </div>
      </div>}
    </div>
  )
}

export default DetailsSummary