import type { State } from "../context/BiometricsProvider";

const getBmi = (
  state: State,
): null | { bmi: string; least: string; highest: string; desc: string } => {
  const minBmi = 18.5;
  const maxBmi = 24.9;

  if (state.biometrics.type === "metric") {
    const { heightCm, weightKg } = state.biometrics;

    if (!heightCm || !weightKg) return null;

    if (Number.isNaN(Number(heightCm)) || Number.isNaN(Number(weightKg)))
      return null;

    const height = Number(heightCm) / 100;
    const weight = Number(weightKg);

    const bmi = weight / (height * height);
    const least = (minBmi * height * height).toFixed(1);
    const highest = (maxBmi * height * height).toFixed(1);

    const desc = bmi < minBmi || bmi > maxBmi ? "an unhealthy" : "a healthy";

    return {
      bmi: bmi.toFixed(1),
      least,
      highest,
      desc,
    };
  } else return null;
};

export default getBmi;
