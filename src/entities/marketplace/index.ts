import { api } from "@/shared/api";
export const getCatalog = () =>
  api<{ id: number; name: string }[]>("marketplaces");
