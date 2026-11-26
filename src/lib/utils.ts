export { cn } from "cn";

const rubFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

/** Форматирует стоимость курса в рублях через стандартный Intl.NumberFormat. */
export function formatRubPrice(amount: number): string {
  return rubFormatter.format(amount);
}
