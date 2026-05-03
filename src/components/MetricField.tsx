interface Props {
  id: string;
  label: string;
  unit: string;
}

const MetricField = ({ id, label, unit }: Props) => {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <div className="input-group">
        <input placeholder="0" type="text" id={id} className="primary-input" inputMode="decimal" />
        <span className="input-unit">{unit}</span>
      </div>
      <p className="error-message">Enter a number</p>
    </div>
  )
}

export default MetricField