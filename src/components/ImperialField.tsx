import NumberInput from "./NumberInput";

interface Props {
  id: string;
  secondaryId: string;
  unit: string;
  secondaryUnit: string
  label: string;
}

const ImperialField = ({ id, secondaryId, unit, secondaryUnit, label }: Props) => {

  return (
    <div className="form-group form-group--imperial">
      <label className="form-label" htmlFor={id}>{label}</label>
      <NumberInput id={id} unit={unit} />
      <NumberInput id={secondaryId} unit={secondaryUnit} />
      <p className="error-message">Enter a number</p>
    </div>
  )
}

export default ImperialField