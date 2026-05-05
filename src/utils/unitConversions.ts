export const toStones = (
  totalPounds: string,
): { stones: string; pounds: string } => {
  const stones = Math.floor(+totalPounds / 14).toString();
  const pounds = (+totalPounds % 14).toString();

  return { stones, pounds };
};
