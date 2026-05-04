import useBiometrics from "../hooks/useBiometrics";
import ImperialField from "./ImperialField";
import MetricField from "./MetricField";
import RadioField from "./RadioField"

const DetailsForm = () => {
  const { state: { measuringSystem } } = useBiometrics();

  const isMetric = measuringSystem === 'metric';

  return (
    <form className="details-form" action="">
      <h2 className="small">Enter your details below</h2>
      <div className="details-form__system">
        <RadioField id="metric" label="Metric" />
        <RadioField id="imperial" label="Imperial" />
      </div>
      {isMetric && <>
        <MetricField id="heightCm" label="Height" unit="cm" />
        <MetricField id="weightKg" label="Weight" unit="kg" />
      </>}

      {!isMetric && <>
        <ImperialField id='heightFt' secondaryId="heightIn" unit='ft' secondaryUnit='in' label="Height" />
        <ImperialField id='weightSt' secondaryId="weightLbs" unit='st' secondaryUnit='lbs' label="Weight" />
      </>}

    </form>
  )
}

export default DetailsForm