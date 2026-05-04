import type { BiometricData } from "../context/BiometricsProvider";
import useBiometrics from "../hooks/useBiometrics";

interface Props {
  id: string;
  secondaryId: string;
  unit: string;
  secondaryUnit: string
  label: string;
}

const ImperialField = ({ id, secondaryId, unit, secondaryUnit, label }: Props) => {
  const { state: { biometrics }, dispatch } = useBiometrics();
  const primaryVal = biometrics[id as keyof BiometricData];
  const secondaryVal = biometrics[secondaryId as keyof BiometricData];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    const currentId = e.target.id;
    const regex = /^(?![^.]*\.[^.]*\.)[0-9]*\.?[0-9]*$/;

    if (currentId === id) {
      if (newVal === '') dispatch({ type: "SET_VALUE", id: currentId, value: newVal });
      else if (!regex.test(newVal)) return;
      else dispatch({ type: "SET_VALUE", id: currentId as keyof BiometricData, value: newVal });
    } else {
      if (newVal === '') dispatch({ type: "SET_VALUE", id: currentId, value: newVal });
      else if (!regex.test(newVal)) return;
      else dispatch({ type: "SET_VALUE", id: currentId as keyof BiometricData, value: newVal });
    }
  }

  return (
    <div className="form-group form-group--imperial">
      <label className="form-label" htmlFor={id}>{label}</label>
      <div className="input-group">
        <input value={primaryVal} onChange={handleChange} placeholder="0" type="text" id={id} className="primary-input" inputMode="decimal" />
        <span className="input-unit">{unit}</span>
      </div>
      <div className="input-group">
        <input value={secondaryVal} onChange={handleChange} placeholder="0" type="text" id={secondaryId} className="primary-input" inputMode="decimal" />
        <span className="input-unit">{secondaryUnit}</span>
      </div>
      <p className="error-message">Enter a number</p>
    </div>
  )
}

export default ImperialField