interface Props {
  id: string;
  label: string;
}

const RadioField = ({ id, label }: Props) => {
  return (
    <div className="radio-group">
      <label htmlFor={id} className="btn-radio">
        <input type="radio" name="unit" id={id} />
      </label>
      <label className="radio-label" htmlFor={id}>{label}</label>
    </div>
  )
}

export default RadioField