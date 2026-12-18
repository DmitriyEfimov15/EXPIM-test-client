import { it, expect } from "vitest";
import { schema } from "./schema";
it("скрытые расходы не мешают записать поступление", () => {
  const v = {
    day: "2026-12-01",
    qty: 1,
    product: 1,
    price: 800,
    market: 1,
    commission: NaN,
    logistics: 0,
    ads: 0,
  };
  expect(schema.safeParse({ ...v, sale: false }).success).toBe(true);
  expect(schema.safeParse({ ...v, sale: true }).success).toBe(false);
});
