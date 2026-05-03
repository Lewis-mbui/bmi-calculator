import type { BiometricData } from "../context/BiometricsProvider";
import useBiometrics from "../hooks/useBiometrics";

interface Props {
  id: string;
  label: string;
  unit: string;
}

const MetricField = ({ id, label, unit }: Props) => {
  const { state: { biometrics }, dispatch } = useBiometrics();
  const value = biometrics[id as keyof BiometricData];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    const regex = /^(?![^.]*\.[^.]*\.)[0-9]*\.?[0-9]*$/;

    if (newVal === '') dispatch({ type: "set value", id: id as keyof BiometricData, value: newVal });
    else if (!regex.test(newVal)) return;
    else dispatch({ type: "set value", id: id as keyof BiometricData, value: newVal });
  }

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <div className="input-group">
        <input onChange={handleChange} value={value} placeholder="0" type="text" id={id} className="primary-input" inputMode="decimal" />
        <span className="input-unit">{unit}</span>
      </div>
      <p className="error-message">Enter a number</p>
    </div>
  )
}

export default MetricField