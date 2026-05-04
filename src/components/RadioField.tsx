import { useEffect, useRef } from "react";
import useBiometrics from "../hooks/useBiometrics";
import type { MeasuringSystem } from "../context/BiometricsProvider";

interface Props {
  id: MeasuringSystem;
  label: string;
}

const RadioField = ({ id, label }: Props) => {
  const { state: { measuringSystem }, dispatch } = useBiometrics();
  const radioRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!radioRef.current) return;

    const { id } = radioRef.current;
    if (id === measuringSystem) radioRef.current.checked = true;
    else radioRef.current.checked = false;
  }, [])

  return (
    <div className="radio-group">
      <label htmlFor={id} className="btn-radio">
        <input onChange={() => dispatch({ type: "SELECT_SYSTEM", system: id })} ref={radioRef} type="radio" name="unit" id={id} />
      </label>
      <label className="radio-label" htmlFor={id}>{label}</label>
    </div>
  )
}

export default RadioField