import { createContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";

export type MeasuringSystem = 'imperial' | 'metric';

interface State {
  measuringSystem: MeasuringSystem;
}

type Action = { type: 'select system', system: MeasuringSystem }

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "select system":
      return { ...state, measuringSystem: action.system }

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