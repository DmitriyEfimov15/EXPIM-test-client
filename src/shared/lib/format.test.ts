import { it, expect } from "vitest";
import { money, percent, date } from "./index";
it("показывает копейки и отличает отсутствие маржи от нуля", () => {
  expect(money(1050)).toBe("10,5 ₽");
  expect(percent(null)).toBe("—");
  expect(percent(0)).toBe("0,00%");
  expect(date("2026-12-01")).toBe("01.12.2026");
});
