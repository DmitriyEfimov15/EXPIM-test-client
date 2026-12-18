import type { Sale } from "@/entities/sale";
import type { Receipt } from "@/entities/receipt";
import { schema } from "./schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DatePicker,
  Choice,
  Button,
  Input,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/ui";
import { money } from "@/shared/lib";
import { api } from "@/shared/api";
type Values = z.infer<typeof schema>;
export function Create({
  products,
  markets,
  close,
  initial,
  editing,
}: {
  products: Record<number, string>;
  markets: Record<number, string>;
  close: () => void;
  initial: boolean;
  editing?: Sale | Receipt;
}) {
  const original = editing && "market" in editing ? editing : undefined;
  const client = useQueryClient();
  const {
    register,
    watch,
    setValue,
    clearErrors,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      sale: initial,
      day: editing?.day ?? new Date().toLocaleDateString("sv-SE"),
      product: editing?.product ?? 1,
      market: original?.market ?? 1,
      qty: editing?.qty ?? 1,
      price: editing ? editing.price / 100 : undefined,
      commission: (original?.commission ?? 0) / 100,
      logistics: (original?.logistics ?? 0) / 100,
      ads: (original?.ads ?? 0) / 100,
    },
  });
  const sale = watch("sale");
  const save = useMutation({
    mutationFn: (v: Values) => {
      const cents = (n: number) => Math.round(n * 100);
      return api(
        (v.sale ? "sales" : "receipts") + (editing ? "/" + editing.id : ""),
        {
          day: v.day,
          product: v.product,
          qty: v.qty,
          price: cents(v.price),
          ...(v.sale
            ? {
                market: v.market,
                commission: cents(v.commission),
                logistics: cents(v.logistics),
                ads: cents(v.ads),
              }
            : {}),
        },
        editing ? "PUT" : "POST",
      );
    },
    onSuccess: async () => {
      await client.invalidateQueries();
      close();
    },
  });
  const [quantity, unitPrice] = watch(["qty", "price"]);
  const total = quantity * Math.round(unitPrice * 100);
  const numeric = { valueAsNumber: true };
  function field(
    key: "qty" | "price" | "commission" | "logistics" | "ads",
    name: string,
  ) {
    return (
      <label>
        {name}
        <Input
          required
          type="number"
          step={key === "qty" ? 1 : 0.01}
          min={key === "qty" ? 1 : 0}
          {...register(key, numeric)}
        />
      </label>
    );
  }
  return (
    <Dialog open onOpenChange={(v) => !v && !save.isPending && close()}>
      <DialogContent
        className="operation sm:max-w-[560px]"
        aria-describedby={undefined}
      >
        <DialogTitle>
          {editing
            ? sale
              ? "Изменить продажу"
              : "Изменить поступление"
            : "Новая операция"}
        </DialogTitle>
        {!editing && (
          <Tabs
            value={sale ? "sale" : "receipt"}
            onValueChange={(v) => {
              setValue("sale", v === "sale");
              clearErrors();
              save.reset();
            }}
          >
            <TabsList className="w-full h-11">
              <TabsTrigger value="sale">Продажа</TabsTrigger>
              <TabsTrigger value="receipt">Поступление</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
        <form onSubmit={handleSubmit((v) => save.mutate(v))}>
          <div className="operation-body">
            <div className="fields">
              <div className="field">
                Дата
                <DatePicker
                  value={watch("day")}
                  label="Дата"
                  onChange={(v) => setValue("day", v)}
                />
              </div>
              <div className="field">
                Товар
                <Choice
                  label="Товар"
                  items={products}
                  value={String(watch("product"))}
                  onChange={(v) => setValue("product", Number(v))}
                />
              </div>
              {field("qty", "Количество, шт.")}
              {field(
                "price",
                sale ? "Цена продажи, ₽/шт." : "Цена закупки, ₽/шт.",
              )}
            </div>
            {(sale || !editing) && (
              <div className="operation-details">
                <fieldset
                  disabled={!sale}
                  inert={!sale}
                  className={sale ? "sale-fields" : "sale-fields invisible"}
                >
                  <div className="field col-span-full">
                    Площадка
                    <Choice
                      label="Площадка"
                      items={markets}
                      value={String(watch("market"))}
                      onChange={(v) => setValue("market", Number(v))}
                    />
                  </div>

                  <fieldset className="border-t pt-4">
                    <h3>Расходы на всю продажу</h3>
                    <div className="fees">
                      {field("commission", "Комиссия, ₽")}
                      {field("logistics", "Логистика, ₽")}
                      {field("ads", "Реклама, ₽")}
                    </div>
                  </fieldset>
                </fieldset>
                {!sale && (
                  <div className="receipt-total">
                    <h3>Сумма закупки</h3>
                    <output>
                      {Number.isFinite(total) && quantity > 0 && unitPrice >= 0
                        ? money(total)
                        : "—"}
                    </output>
                    <p>
                      {Number.isFinite(total) && quantity > 0 && unitPrice >= 0
                        ? quantity +
                          " шт. × " +
                          money(Math.round(unitPrice * 100))
                        : "Введите количество и цену за единицу"}
                    </p>
                  </div>
                )}
              </div>
            )}
            {Object.keys(errors).length > 0 && (
              <p role="alert">Проверьте дату, количество и суммы</p>
            )}
            {save.error && <p role="alert">{save.error.message}</p>}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={save.isPending}
              onClick={close}
            >
              Отмена
            </Button>
            <Button type="submit" disabled={save.isPending}>
              {save.isPending ? "Сохранение…" : "Сохранить"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
