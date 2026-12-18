export const money = (x: number) =>
  (x / 100).toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
export const date = (day: string) => day.split("-").reverse().join(".");
export const percent = (x: number | null) =>
  x === null ? "—" : x.toFixed(2).replace(".", ",") + "%";
