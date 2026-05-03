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
        <MetricField id="height" label="Height" unit="cm" />
        <MetricField id="weight" label="Weight" unit="kg" />
      </>}

      {!isMetric && <>
        <ImperialField id='height' secondaryId="sub-height" unit='ft' secondaryUnit='in' label="Height" />
        <ImperialField id='weight' secondaryId="sub-weight" unit='st' secondaryUnit='lbs' label="Weight" />
      </>}

    </form>
  )
}

export default DetailsForm