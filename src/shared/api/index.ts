const unavailable =
  "Не удалось связаться с сервером. Проверьте подключение и повторите попытку.";
export async function api<T>(
  url: string,
  body?: unknown,
  method = body === undefined ? "GET" : "POST",
  headers: Record<string, string> = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetch("/api/" + url, {
      method,
      headers:
        body === undefined
          ? headers
          : { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
    });
  } catch {
    throw Error(unavailable);
  }
  if (response.status >= 500) throw Error(unavailable);
  const data = await response.json().catch(() => {
    throw Error("Сервер вернул неожиданный ответ. Повторите попытку.");
  });
  if (!response.ok)
    throw Error(
      typeof data?.detail === "string"
        ? data.detail
        : "Проверьте значения полей",
    );
  return data;
}
