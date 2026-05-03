import { useContext } from "react";
import { BiometricsContext } from "../context/BiometricsProvider";

const useBiometrics = () => {
  const context = useContext(BiometricsContext);

  if (!context) throw Error("No context for Biometrics");

  return context;
};

export default useBiometrics;
