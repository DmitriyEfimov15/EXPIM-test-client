import { Create } from "@/features/create-operation";
import type { Sale } from "@/entities/sale";
import type { Receipt } from "@/entities/receipt";
import type { Inventory } from "@/entities/inventory";
import type { Report } from "@/entities/financial-report";
import { date, money } from "@/shared/lib";
import { Table } from "@/shared/ui";
import { Details } from "@/features/view-sale-details";
import { useState } from "react";
export type Props = {
  data: Report<Sale, Receipt, Inventory>;
  products: Record<number, string>;
  markets: Record<number, string>;
};
export function Records({
  data,
  products,
  markets,
  mode,
}: { mode: string } & Props) {
  const [editing, edit] = useState<Receipt | Sale>();
  const [id, set] = useState<number>();
  const s = data.sales.find((x) => x.id === id);
  const warehouse = mode === "inventory" || mode === "receipts";
  const fees = mode === "expenses";
  const rows =
    mode === "inventory"
      ? data.inventory.map((x) => [
          x.day,
          products[x.product],
          x.balance,
          x.price,
          x.value,
        ])
      : mode === "receipts"
        ? data.receipts.map((x) => [
            x.day,
            products[x.product],
            x.qty,
            x.price,
            x.qty * x.price,
          ])
        : data.sales.map((x) => [
            x.day,
            products[x.product],
            markets[x.market],
            ...(fees
              ? [x.commission, x.logistics, x.ads, x.expense]
              : [x.qty, x.price, x.revenue, x.cost, x.expense, x.profit]),
          ]);
  return (
    <section>
      <h2>
        {warehouse
          ? mode === "inventory"
            ? "Остатки по партиям"
            : "Партии товаров"
          : fees
            ? "Расходы по продажам"
            : "Продажи"}
      </h2>
      <p>
        {warehouse
          ? "Общий склад всех площадок"
          : "Выберите дату продажи для просмотра расчёта FIFO"}
      </p>
      <Table
        labels={
          warehouse
            ? ["Поступление", "Товар", "Кол-во", "Цена", "Стоимость"]
            : [
                "Дата",
                "Товар",
                "Площадка",
                ...(fees
                  ? ["Комиссия", "Логистика", "Реклама", "Итого"]
                  : [
                      "Кол-во",
                      "Цена",
                      "Выручка",
                      "FIFO",
                      "Расходы",
                      "Прибыль",
                    ]),
              ]
        }
        rows={rows}
        onEdit={
          mode === "inventory"
            ? undefined
            : (i) =>
                edit(mode === "receipts" ? data.receipts[i] : data.sales[i])
        }
        render={(i, j) => {
          const v = rows[i][j];
          if (!j)
            return warehouse ? (
              date(String(v))
            ) : (
              <button className="link" onClick={() => set(data.sales[i].id)}>
                {date(String(v))} ↗
              </button>
            );
          if (j >= (warehouse || fees ? 3 : 4)) return money(+v);
        }}
      />
      {editing && (
        <Create
          products={products}
          markets={markets}
          initial={"market" in editing}
          editing={editing}
          close={() => edit(undefined)}
        />
      )}
      {s && (
        <Details
          s={s}
          title={products[s.product] + " · " + markets[s.market]}
          close={() => set(undefined)}
        />
      )}
    </section>
  );
}
