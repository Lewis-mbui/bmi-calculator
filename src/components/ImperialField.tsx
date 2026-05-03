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
      <div className="input-group">
        <input placeholder="0" type="text" id={id} className="primary-input" inputMode="decimal" />
        <span className="input-unit">{unit}</span>
      </div>
      <div className="input-group">
        <input placeholder="0" type="text" id={secondaryId} className="primary-input" inputMode="decimal" />
        <span className="input-unit">{secondaryUnit}</span>
      </div>
      <p className="error-message">Enter a number</p>
    </div>
  )
}

export default ImperialField