import NumberInput from "./NumberInput";

interface Props {
  id: string;
  label: string;
  unit: string;
}

const MetricField = ({ id, label, unit }: Props) => {

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <NumberInput id={id} unit={unit} />
    </div>
  )
}

export default MetricField