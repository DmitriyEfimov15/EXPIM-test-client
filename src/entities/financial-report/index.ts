import { api } from "@/shared/api";
export type Total = {
  revenue: number;
  cost: number;
  profit: number;
  expense: number;
  margin: number | null;
  qty: number;
  commission: number;
  logistics: number;
  ads: number;
};
export type Group = Total & { key: number };
export type Report<S, R, I> = {
  totals: Total;
  stock: number;
  units: number;
  sales: S[];
  receipts: R[];
  inventory: I[];
  analytics: {
    products: Group[];
    markets: Group[];
    days: (Total & { key: string })[];
  };
};
export const getReport = <S, R, I>(params: string) =>
  api<Report<S, R, I>>("dashboard?" + params);
