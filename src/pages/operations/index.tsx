import { Records, type Props } from "@/widgets/records";
import { money } from "@/shared/lib";
export function Operations(p: Props & { mode: string }) {
  const d = p.data;
  return (
    <>
      <b>
        {
          {
            inventory: money(d.stock) + " · " + d.units + " шт.",
            sales: "Выручка " + money(d.totals.revenue),
            receipts:
              "Закупки " +
              money(d.receipts.reduce((v, r) => v + r.qty * r.price, 0)),
            expenses: "Всего " + money(d.totals.expense),
          }[p.mode]
        }
      </b>
      <Records {...p} />
    </>
  );
}
