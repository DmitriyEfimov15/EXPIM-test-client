import { useState } from "react";
import { Comparison } from "@/widgets/comparison";
import { Records, type Props } from "@/widgets/records";
import { Overview } from "@/widgets/overview";
import { Sheet } from "@/shared/ui";
import { money, percent } from "@/shared/lib";
export function Dashboard(p: Props) {
  const [panel, open] = useState(-1);
  const d = p.data,
    t = d.totals;
  return (
    <>
      <Overview data={d} open={open} />
      <div className="pairs">
        <Comparison groups={d.analytics.products} names={p.products} />
        <Comparison market groups={d.analytics.markets} names={p.markets} />
      </div>
      {panel >= 0 && (
        <Sheet
          title={["Выручка", "Прибыль", "Маржинальность", "Остатки"][panel]}
          close={() => open(-1)}
        >
          {panel !== 3 &&
            Object.entries({
              Выручка: money(t.revenue),
              "Себестоимость FIFO": money(-t.cost),
              Расходы: money(-t.expense),
              Прибыль: money(t.profit),
              "Прибыль / выручка": percent(t.margin),
            }).map(([k, v]) => (
              <div className="line" key={k}>
                {k}
                <b>{v}</b>
              </div>
            ))}
          <Records {...p} mode={panel === 3 ? "inventory" : "sales"} />
        </Sheet>
      )}
    </>
  );
}
