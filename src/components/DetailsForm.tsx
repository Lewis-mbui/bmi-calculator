import NumberField from "./NumberField"
import RadioField from "./RadioField"

const DetailsForm = () => {
  return (
    <form className="details-form" action="">
      <h2 className="small">Enter your details below</h2>
      <div className="form-group--system">
        <RadioField id="metric" label="Metric" />
        <RadioField id="imperial" label="Imperial" />
      </div>
      <NumberField id="height" label="Height" unit="cm" />
      <NumberField id="weight" label="Weight" unit="kg" />
    </form>
  )
}

export default DetailsForm