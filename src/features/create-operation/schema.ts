import { z } from "zod";
const cash = z.number().min(0).max(10000000);
const common = z.object({
  day: z.iso.date(),
  product: z.number(),
  qty: z.number().int().min(1).max(100000),
  price: cash,
});
export const schema = z.discriminatedUnion("sale", [
  common.extend({ sale: z.literal(false) }),
  common.extend({
    sale: z.literal(true),
    market: z.number(),
    commission: cash,
    logistics: cash,
    ads: cash,
  }),
]);
