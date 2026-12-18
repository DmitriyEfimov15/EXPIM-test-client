import { ResetDemo } from "@/features/reset-demo";
import {
  Button,
  Sidebar,
  SidebarTrigger,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  Skeleton,
} from "@/shared/ui";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { NavLink, useLocation, useSearchParams } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Truck,
  Boxes,
  ReceiptText,
  ChartColumn,
  Plus,
} from "lucide-react";
import { Dashboard } from "@/pages/dashboard";
import { Analytics } from "@/pages/analytics";
import { Operations } from "@/pages/operations";
import { getCatalog as products } from "@/entities/product";
import { getCatalog as markets } from "@/entities/marketplace";
import { getReport } from "@/entities/financial-report";
import type { Receipt } from "@/entities/receipt";
import type { Sale } from "@/entities/sale";
import type { Inventory } from "@/entities/inventory";
import { Create } from "@/features/create-operation";
import { Filters } from "@/features/filters";
import "./styles.css";
const routes = ["", "sales", "receipts", "inventory", "expenses", "analytics"];
const titles = [
  "Обзор",
  "Продажи",
  "Поступления",
  "Остатки",
  "Расходы",
  "Аналитика",
];
const icons = [
  LayoutDashboard,
  ShoppingCart,
  Truck,
  Boxes,
  ReceiptText,
  ChartColumn,
];
const names = (rows: { id: number; name: string }[] = []) =>
  Object.fromEntries(rows.map((x) => [x.id, x.name]));
export function App() {
  return (
    <SidebarProvider
      defaultOpen={!document.cookie.includes("sidebar_state=false")}
    >
      <Workspace />
    </SidebarProvider>
  );
}
function Workspace() {
  const { open, isMobile, setOpenMobile } = useSidebar();
  const [adding, add] = useState(false);
  const { pathname, search } = useLocation(),
    mode = pathname.slice(1),
    index = Math.max(0, routes.indexOf(mode));
  const [params] = useSearchParams();
  const p = useQuery({ queryKey: ["products"], queryFn: products });
  const m = useQuery({ queryKey: ["markets"], queryFn: markets });
  const q = useQuery({
    queryKey: ["dashboard", search],
    queryFn: () => getReport<Sale, Receipt, Inventory>(params.toString()),
  });
  const catalog = { products: names(p.data), markets: names(m.data) };
  const error = q.error || p.error || m.error;
  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader className="menu-heading">
          {(open || isMobile) && <span className="company-name">EXPIM</span>}
          <SidebarTrigger
            aria-expanded={isMobile || open}
            aria-label={
              isMobile
                ? "Закрыть меню"
                : open
                  ? "Свернуть меню"
                  : "Открыть меню"
            }
          />
        </SidebarHeader>
        <SidebarContent>
          <nav aria-label="Разделы">
            <SidebarMenu>
              {routes.map((r, i) => {
                const Icon = icons[i];
                return (
                  <SidebarMenuItem key={r}>
                    <SidebarMenuButton
                      asChild
                      isActive={index === i}
                      tooltip={titles[i]}
                    >
                      <NavLink
                        aria-label={titles[i]}
                        to={"/" + r + search}
                        onClick={() => setOpenMobile(false)}
                      >
                        <Icon />
                        {(open || isMobile) && <span>{titles[i]}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </nav>
        </SidebarContent>
      </Sidebar>
      {isMobile && (
        <nav className="dock" aria-label="Быстрые переходы">
          {routes.map((r, i) => {
            const Icon = icons[i];
            return (
              <NavLink key={r} aria-label={titles[i]} to={"/" + r + search}>
                <Icon size={20} />
              </NavLink>
            );
          })}
        </nav>
      )}
      <main className="min-w-0 flex-1">
        <article>
          <div className="page-title">
            {isMobile && <SidebarTrigger aria-label="Открыть меню" />}
            <h1>{titles[index]}</h1>
            <div className="ml-auto"></div>
            <Button
              className="add-btn"
              disabled={!p.data || !m.data}
              onClick={() => add(true)}
            >
              <Plus />
              Добавить операцию
            </Button>
          </div>
          <Filters {...catalog} warehouse={index === 2 || index === 3} />
          {error ? (
            <section role="alert">
              {error.message}{" "}
              <button className="link" onClick={() => location.reload()}>
                Повторить
              </button>
            </section>
          ) : !q.data || !p.data || !m.data ? (
            <section role="status">
              Загрузка…
              <Skeleton className="h-28 mt-3" />
            </section>
          ) : index === 0 ? (
            <Dashboard data={q.data} {...catalog} />
          ) : index === 5 ? (
            <Analytics data={q.data} {...catalog} />
          ) : (
            <Operations mode={mode} data={q.data} {...catalog} />
          )}
          {adding && (
            <Create
              {...catalog}
              initial={index !== 2}
              close={() => add(false)}
            />
          )}
          <ResetDemo />
        </article>
      </main>
    </>
  );
}
