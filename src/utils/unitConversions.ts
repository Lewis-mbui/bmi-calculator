export const toImperialHeight = (centimeters: string): string[] => {
  const cent = Number(centimeters);

  if (Number.isNaN(cent) || cent === 0) return ["", ""];

  const feet = Math.floor(cent / 30.48);
  const inches = Math.floor((cent % 30.48) / 2.54);

  return ["" + feet, "" + inches];
};

export const toMetricHeight = (imperialUnits: string[]): string => {
  const [feet, inches] = imperialUnits;
  const ft = Number(feet) || 0;
  const inc = Number(inches) || 0;

  return (ft * 30.48 + inc * 2.54).toFixed(2) || "";
};
