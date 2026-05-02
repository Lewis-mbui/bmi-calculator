interface Props {
  label: string;
  id: string;
  unit: string;
}


const NumberField = ({ id, label, unit }: Props) => {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <div className="input-group">
        <input placeholder="0" type="text" id="height" className="primary-input" inputMode="decimal" />
        <span className="input-unit">{unit}</span>
      </div>
      <p className="error-message">Enter a number</p>
    </div>
  )
}

export default NumberField