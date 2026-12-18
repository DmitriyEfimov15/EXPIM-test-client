import { ArrowUp, ArrowDown, ArrowUpDown, Pencil } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Sheet as Panel, SheetContent, SheetTitle } from "./sheet";
import {
  Table as Grid,
  TableHeader,
  TableBody,
  TableHead,
  TableCell,
  TableRow,
} from "./table";
import { Button } from "./button";
export { Button } from "./button";
export { Checkbox } from "./checkbox";
export { Input } from "./input";
export { Skeleton } from "./skeleton";
export { DatePicker, Choice } from "./fields";
export { Dialog, DialogContent, DialogTitle, DialogFooter } from "./dialog";
export { Tabs, TabsList, TabsTrigger } from "./tabs";
export {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "./sidebar";
export function Sheet({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  return (
    <Panel open onOpenChange={(v) => !v && close()}>
      <SheetContent
        aria-describedby={undefined}
        className="p-6 overflow-auto sm:max-w-xl block"
      >
        <SheetTitle className="mb-6">{title}</SheetTitle>
        {children}
      </SheetContent>
    </Panel>
  );
}
export function Table({
  labels,
  rows,
  render,
  onEdit,
}: {
  labels: string[];
  rows: (string | number)[][];
  render?: (i: number, j: number) => ReactNode;
  onEdit?: (i: number) => void;
}) {
  const [[column, direction], set] = useState([-1, 1]);
  return (
    <>
      <Grid className="report">
        <TableHeader>
          <TableRow>
            {onEdit && (
              <TableHead className="w-10">
                <span className="sr-only">Правка</span>
              </TableHead>
            )}
            {labels.map((label, j) => {
              const active = column === j;
              const Icon = active
                ? direction === 1
                  ? ArrowUp
                  : ArrowDown
                : ArrowUpDown;
              return (
                <TableHead
                  key={label}
                  aria-sort={
                    active
                      ? direction === 1
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                  className={j === 0 ? "text-left" : "text-right"}
                >
                  <button
                    className="sort"
                    onClick={() => set([j, active ? -direction : 1])}
                  >
                    {label}
                    <Icon size={14} aria-hidden />
                  </button>
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows
            .map((r, i) => ({ r, i }))
            .sort((a, b) => {
              const x = a.r[column],
                y = b.r[column];
              if (x === y) return 0;
              if (x === "—" || y === "—") return x === "—" ? 1 : -1;
              return (
                direction *
                (typeof x === "number" && typeof y === "number"
                  ? x - y
                  : String(x).localeCompare(String(y), "ru"))
              );
            })
            .map(({ r, i }) => (
              <TableRow key={i}>
                {onEdit && (
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Изменить"
                      aria-label={"Изменить " + r[1] + ", " + r[0]}
                      onClick={() => onEdit(i)}
                    >
                      <Pencil />
                    </Button>
                  </TableCell>
                )}
                {r.map((v, j) => (
                  <TableCell
                    key={j}
                    className={j === 0 ? "text-left" : "text-right"}
                  >
                    {render?.(i, j) ?? v}
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </Grid>
      {!rows.length && (
        <p className="p-6 text-center">Нет операций за выбранный период</p>
      )}
    </>
  );
}
