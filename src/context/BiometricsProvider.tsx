import { createContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";

export type MeasuringSystem = 'imperial' | 'metric';

export type BiometricData = { type: 'metric', heightCm: string, weightKg: string }
  | { type: 'imperial', heightFt: string, heightIn: string, weightSt: string, weightLbs: string }

export interface State {
  biometrics: BiometricData;
  measuringSystem: MeasuringSystem;
}

type Action = { type: 'SELECT_SYSTEM', system: MeasuringSystem }
  | { type: 'SET_VALUE', value: string, id: string }

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SELECT_SYSTEM":
      if (action.system === "imperial") return {
        measuringSystem: "imperial",
        biometrics: {
          type: 'imperial',
          heightFt: '',
          heightIn: '',
          weightSt: '',
          weightLbs: '',
        }
      };
      else return {
        measuringSystem: "metric",
        biometrics: {
          type: 'metric',
          heightCm: '',
          weightKg: ''
        }
      };
    case 'SET_VALUE':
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

  const initState: State = initialSystemVal === 'metric' ? {
    measuringSystem: initialSystemVal,
    biometrics: {
      type: 'metric',
      heightCm: '',
      weightKg: ''
    }
  } : {
    measuringSystem: 'imperial',
    biometrics: {
      type: 'imperial',
      heightFt: '',
      heightIn: '',
      weightSt: '',
      weightLbs: ''
    }
  }

  const [state, dispatch] = useReducer(reducer, initState);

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