import { Input, Checkbox } from "@/shared/ui";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { api } from "@/shared/api";
import { Sheet } from "@/shared/ui";
export function ResetDemo() {
  const [open, setOpen] = useState(false);
  const [, setParams] = useSearchParams();
  const client = useQueryClient();
  const demo = useQuery({
    queryKey: ["demo"],
    queryFn: () => api<{ enabled: boolean }>("demo"),
  });
  const reset = useMutation({
    mutationFn: (code: string) =>
      api("demo/reset", {}, "POST", { "X-Demo-Token": code }),
    onSuccess: async () => {
      setParams({});
      await client.invalidateQueries();
      setOpen(false);
    },
  });
  if (!demo.data?.enabled) return null;
  return (
    <>
      <button
        className="link ml-auto"
        onClick={() => {
          reset.reset();
          setOpen(true);
        }}
      >
        Сбросить демоданные
      </button>
      {open && (
        <Sheet
          title="Восстановить тестовые данные"
          close={() => setOpen(false)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              reset.mutate(String(new FormData(e.currentTarget).get("code")));
              e.currentTarget.reset();
            }}
          >
            <p>
              Все добавленные операции и изменения будут удалены для всех
              пользователей стенда. Вернутся три исходных поступления и три
              продажи.
            </p>
            <label>
              Код сброса
              <Input type="password" autoComplete="off" name="code" required />
            </label>
            <label className="flex items-center">
              <Checkbox required /> Подтверждаю удаление изменений
            </label>
            {reset.error && <p role="alert">{reset.error.message}</p>}
            <button className="primary" disabled={reset.isPending}>
              Восстановить данные
            </button>
          </form>
        </Sheet>
      )}
    </>
  );
}
