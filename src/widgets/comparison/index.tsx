import { money, percent } from "@/shared/lib";
import { Table } from "@/shared/ui";
import type { Group } from "@/entities/financial-report";
export function Comparison({
  groups,
  names,
  market = false,
  full = false,
}: {
  groups: Group[];
  names: Record<number, string>;
  market?: boolean;
  full?: boolean;
}) {
  return (
    <section>
      <h2>{market ? "Маркетплейсы" : "Товары"}</h2>
      <Table
        labels={[
          market ? "Площадка" : "Название",
          "Выручка",
          ...(full ? ["Себестоимость", "Расходы"] : []),
          "Прибыль",
          "Маржа",
        ]}
        rows={groups.map((g) => [
          names[g.key],
          g.revenue,
          ...(full ? [g.cost, g.expense] : []),
          g.profit,
          g.margin ?? "—",
        ])}
        render={(i, j) => {
          const g = groups[i];
          if (!j)
            return (
              <span className="entity">
                <i className={(market ? "market" : "item") + g.key}>
                  {market ? (g.key === 1 ? "O" : "W") : names[g.key].slice(-1)}
                </i>
                {names[g.key]}
              </span>
            );
          if (j === (full ? 5 : 3))
            return (
              <span
                className={!g.margin ? "flat" : g.margin < 0 ? "loss" : "gain"}
              >
                {percent(g.margin)}
              </span>
            );
          return money(
            [0, g.revenue, ...(full ? [g.cost, g.expense] : []), g.profit][j],
          );
        }}
      />
    </section>
  );
}
