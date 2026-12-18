import type { Group } from "@/entities/financial-report";
import { money, percent } from "@/shared/lib";
export function Insights({
  groups,
  names,
}: {
  groups: Group[];
  names: Record<number, string>;
}) {
  const best = groups
    .filter((g) => g.margin !== null)
    .sort((a, b) => Number(b.margin) - Number(a.margin))[0];
  const fees = [...groups].sort((a, b) => b.expense - a.expense)[0];
  if (groups.length < 2) return null;
  return (
    <section>
      <h2>Сравнение товаров за период</h2>
      {best && (
        <div className="line">
          Максимальная маржа
          <b>
            {names[best.key]} · {percent(best.margin)}
          </b>
        </div>
      )}
      <div className="line">
        Самые высокие расходы
        <b>
          {names[fees.key]} · {money(fees.expense)}
        </b>
      </div>
    </section>
  );
}
