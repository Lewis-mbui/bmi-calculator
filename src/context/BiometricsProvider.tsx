import { createContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";

export type MeasuringSystem = 'imperial' | 'metric';

export interface BiometricData {
  height: string;
  weight: string;
}

interface State {
  biometrics: BiometricData;
  measuringSystem: MeasuringSystem;
}

type Action = { type: 'select system', system: MeasuringSystem } |
{ type: 'set value', value: string, id: keyof BiometricData }

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "select system":
      return { ...state, measuringSystem: action.system }
    case "set value":
      return { ...state, biometrics: { ...state.biometrics, [action.id]: action.value } }
    default:
      return state;
  }
}

interface BiometricsContextType {
  state: State;
  dispatch: Dispatch<Action>
}

export const BiometricsContext = createContext<BiometricsContextType | null>(null);


interface Props { children: ReactNode }

const BiometricsProvider = ({ children }: Props) => {
  const initialSystemVal = localStorage.getItem('system') as MeasuringSystem || 'metric';

  const [state, dispatch] = useReducer(reducer, {
    biometrics: { height: '', weight: '' },
    measuringSystem: initialSystemVal
  });

  useEffect(() => {
    localStorage.setItem('system', state.measuringSystem)
  }, [state.measuringSystem]);

  return (
    <BiometricsContext.Provider value={{ state, dispatch }}>
      {children}
    </BiometricsContext.Provider>
  )
}

export default BiometricsProvider