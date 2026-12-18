import { it, expect, vi, afterEach } from "vitest";
import { api } from "./index";
afterEach(() => {
  vi.unstubAllGlobals();
});
it("сохраняет сообщение при дефиците", async () => {
  vi.stubGlobal("fetch", async () =>
    Response.json({ detail: "Недостаточно товара" }, { status: 409 }),
  );
  await expect(api("sales")).rejects.toThrow("Недостаточно товара");
});
it("обрабатывает недоступный прокси", async () => {
  vi.stubGlobal("fetch", async () => new Response("<html>", { status: 502 }));
  await expect(api("products")).rejects.toThrow("Не удалось связаться");
});
