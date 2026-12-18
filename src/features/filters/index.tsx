import { useSearchParams } from "react-router-dom";
import { DatePicker, Choice, Button } from "@/shared/ui";
export function Filters({
  products,
  markets,
  warehouse,
}: {
  products: Record<number, string>;
  markets: Record<number, string>;
  warehouse: boolean;
}) {
  const [params, set] = useSearchParams();
  const bind = (key: string) => ({
    value: params.get(key) || "",
    onChange: (value: string) => {
      const next = new URLSearchParams(params);
      if (value) next.set(key, value);
      else next.delete(key);
      set(next);
    },
  });
  return (
    <div className="filters">
      <DatePicker clearable label="Начало периода" {...bind("date_from")} />
      <DatePicker clearable label="Конец периода" {...bind("date_to")} />
      <Choice
        label="Товар"
        all="Все товары"
        items={products}
        {...bind("product_id")}
      />
      {!warehouse && (
        <Choice
          label="Площадка"
          all="Все площадки"
          items={markets}
          {...bind("marketplace_id")}
        />
      )}
      {params.size > 0 ? (
        <Button variant="ghost" onClick={() => set({})}>
          Сбросить
        </Button>
      ) : (
        <small>За всё время</small>
      )}
    </div>
  );
}
