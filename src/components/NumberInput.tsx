import type { BiometricData } from "../context/BiometricsProvider";
import useBiometrics from "../hooks/useBiometrics";

interface Props {
  id: string;
  unit: string;
}


const NumberInput = ({ id, unit }: Props) => {
  const { state: { biometrics }, dispatch } = useBiometrics();
  const val = biometrics[id as keyof BiometricData];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const id = e.target.id;
    const newVal = e.target.value;
    const regex = /^(?![^.]*\.[^.]*\.)[0-9]*\.?[0-9]*$/;

    if (newVal === '') dispatch({ type: "SET_VALUE", id, value: newVal });
    else if (!regex.test(newVal)) return;
    else dispatch({ type: "SET_VALUE", id, value: newVal });
  }

  return (

    <div className="input-group">
      <input onChange={handleChange} value={val} placeholder="0" type="text" id={id} className="primary-input" inputMode="decimal" />
      <span className="input-unit">{unit}</span>
    </div>

  )
}

export default NumberInput