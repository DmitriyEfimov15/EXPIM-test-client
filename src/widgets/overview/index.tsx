import {
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Wallet,
  ChartNoAxesCombined,
  Percent,
  Package,
  ArrowUpRight,
} from "lucide-react";
import { money, date, percent } from "@/shared/lib";
import type { Report } from "@/entities/financial-report";
const series = ["var(--chart-revenue)", "var(--chart-profit)"];
const expenses = [
  "var(--chart-commission)",
  "var(--chart-logistics)",
  "var(--chart-ads)",
];
export function Overview({
  data,
  open,
}: {
  data: Report<unknown, unknown, unknown>;
  open: (i: number) => void;
}) {
  const t = data.totals;
  const slices = [
    { name: "Комиссия", value: t.commission },
    { name: "Логистика", value: t.logistics },
    { name: "Реклама", value: t.ads },
  ];
  const labels = ["Выручка", "Прибыль", "Маржинальность", "Остатки"];
  const icons = [Wallet, ChartNoAxesCombined, Percent, Package];
  return (
    <>
      <div className="cards">
        {[
          money(t.revenue),
          money(t.profit),
          percent(t.margin),
          money(data.stock),
        ].map((v, i) => {
          const Icon = icons[i];
          return (
            <button key={i} onClick={() => open(i)}>
              <div className="flex items-center gap-2">
                <i>
                  <Icon size={18} />
                </i>
                {labels[i]}
                <ArrowUpRight size={16} className="ml-auto opacity-70" />
              </div>
              <strong data-sign={i === 1 ? Math.sign(t.profit) : undefined}>
                {v}
              </strong>
              <small>
                {
                  [
                    t.qty + " шт. продано",
                    "После всех расходов",
                    "Доля прибыли в выручке",
                    data.units + " шт. на складе",
                  ][i]
                }
              </small>
            </button>
          );
        })}
      </div>
      <div className="charts">
        <section>
          <div className="flex flex-wrap gap-3 justify-between items-center mb-5">
            <h2>Динамика продаж</h2>
            <div className="legend">
              <span>Выручка</span>
              <span>Прибыль</span>
            </div>
          </div>
          {data.sales.length ? (
            <ResponsiveContainer width="100%" height={215}>
              <BarChart
                data={data.analytics.days}
                margin={{ top: 8, right: 5, bottom: 0, left: 0 }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="4 4"
                  stroke="var(--border)"
                />
                <XAxis
                  axisLine={false}
                  tickLine={false}
                  tickMargin={10}
                  dataKey="key"
                  tickFormatter={(v) => date(v).slice(0, 5)}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={62}
                  tickFormatter={money}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    borderRadius: 8,
                  }}
                  itemStyle={{ color: "var(--ink)" }}
                  cursor={{ fill: "var(--canvas)" }}
                  labelFormatter={(v) => date(String(v))}
                  formatter={(v) => money(Number(v))}
                />
                {["revenue", "profit"].map((k, i) => (
                  <Bar
                    isAnimationActive={false}
                    key={k}
                    dataKey={k}
                    name={i ? "Прибыль" : "Выручка"}
                    radius={[5, 5, 0, 0]}
                    maxBarSize={40}
                    fill={series[i]}
                  >
                    {" "}
                    {i === 1 &&
                      data.analytics.days.map((d) => (
                        <Cell
                          key={d.key}
                          fill={d.profit < 0 ? "var(--negative)" : series[i]}
                        />
                      ))}
                  </Bar>
                ))}
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>Нет продаж</p>
          )}
        </section>
        <section>
          <h2>Структура расходов</h2>
          <div className="donut">
            <div className="relative">
              <PieChart width={166} height={180}>
                <Pie
                  isAnimationActive={false}
                  data={slices}
                  dataKey="value"
                  innerRadius={62}
                  outerRadius={80}
                  paddingAngle={1}
                  startAngle={90}
                  endAngle={-270}
                >
                  {slices.map((s, i) => (
                    <Cell key={s.name} fill={expenses[i]} />
                  ))}
                </Pie>
              </PieChart>
              <div className="center">
                <small>Всего</small>
                <b>{money(t.expense)}</b>
              </div>
            </div>
            <div className="grow">
              {slices.map((s, i) => (
                <div className="slice" key={s.name}>
                  <span style={{ background: expenses[i] }} />
                  {s.name}
                  <b>{money(s.value)}</b>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
