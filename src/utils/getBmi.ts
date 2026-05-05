import type { State } from "../context/BiometricsProvider";
import { toStones } from "./unitConversions";

const getBmi = (
  state: State,
): null | { bmi: string; least: string; highest: string; desc: string } => {
  const minBmi = 18.5;
  const maxBmi = 24.9;

  // METRIC MODE
  if (state.biometrics.type === "metric") {
    const { heightCm, weightKg } = state.biometrics;

    // IN CASES WHERE WE HAVE A PERIOD --> <empty string>
    const cm = Number(heightCm) || "";
    const kg = Number(weightKg) || "";

    if (!cm || !kg) return null;

    const height = cm / 100;
    const weight = kg;

    const bmi = weight / (height * height);
    const least = `${(minBmi * height * height).toFixed(1)}kgs`;
    const highest = `${(maxBmi * height * height).toFixed(1)}kgs`;

    const desc = bmi < minBmi || bmi > maxBmi ? "an unhealthy" : "a healthy";

    return {
      bmi: bmi.toFixed(1),
      least,
      highest,
      desc,
    };

    // IMPERIAL MODE
  } else if (state.biometrics.type === "imperial") {
    const { heightFt, heightIn, weightSt, weightLbs } = state.biometrics;

    // IN CASES WHERE WE HAVE A PERIOD --> <empty string>
    const feet = Number(heightFt) || "";
    const inches = Number(heightIn) || "";
    const stones = Number(weightSt) || "";
    const lbs = Number(weightLbs) || "";

    // we should have at least one unit of height and one unit of weight
    if ((!feet && !inches) || (!stones && !lbs)) return null;

    // ANY EMPTY STRINGS HERE GETS CONVERTED TO 0
    const totalPounds = +stones * 14 + +lbs;
    const totalInhes = +feet * 12 + +inches;

    const bmi = (totalPounds / totalInhes ** 2) * 703;

    // get the minimum weight in pounds [Wmin = 18.5H^2 / 703] then convert to St and lbs
    const leastWeight = toStones(
      Math.round((minBmi * totalInhes ** 2) / 703).toString(),
    );
    const least = `${leastWeight.stones}st ${leastWeight.pounds}lbs`;

    // get the max weight in pounds [Wmax = 24.9H^2 / 703] then convert to St and lbs
    const highestWeight = toStones(
      Math.round((maxBmi * totalInhes ** 2) / 703).toString(),
    );
    const highest = `${highestWeight.stones}st ${highestWeight.pounds}lbs`;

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
