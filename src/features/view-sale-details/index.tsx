import { useQuery } from "@tanstack/react-query";
import { Sheet } from "@/shared/ui";
import { api } from "@/shared/api";
import { date, money } from "@/shared/lib";
import type { Sale } from "@/entities/sale";
import type { Receipt } from "@/entities/receipt";
export function Details({
  s,
  title,
  close,
}: {
  s: Sale;
  title: string;
  close: () => void;
}) {
  const q = useQuery({
    queryKey: ["sale", s.id],
    queryFn: () =>
      api<Pick<Receipt, "id" | "day" | "qty" | "price">[]>("sales/" + s.id),
  });
  return (
    <Sheet title={title} close={close}>
      <p>
        {date(s.day)} · {s.qty} шт. × {money(s.price)}
      </p>
      {Object.entries({
        Выручка: s.revenue,
        "Себестоимость FIFO": -s.cost,
        Комиссия: -s.commission,
        Логистика: -s.logistics,
        Реклама: -s.ads,
        Прибыль: s.profit,
      }).map(([k, v]) => (
        <div className="line" key={k}>
          {k}
          <b>{money(v)}</b>
        </div>
      ))}
      <h3 className="mt-8">Списание по партиям</h3>
      {q.isLoading
        ? "Загрузка…"
        : q.error
          ? "Ошибка загрузки"
          : q.data?.map((b) => (
              <div className="line" key={b.id}>
                {date(b.day)} · {b.qty} × {money(b.price)}
                <b>{money(b.price * b.qty)}</b>
              </div>
            ))}
    </Sheet>
  );
}
