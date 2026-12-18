import { Insights } from "@/widgets/business-insights";
import { Comparison } from "@/widgets/comparison";
import { Records, type Props } from "@/widgets/records";
export function Analytics(p: Props) {
  return (
    <>
      <Comparison full groups={p.data.analytics.products} names={p.products} />
      <Comparison
        full
        market
        groups={p.data.analytics.markets}
        names={p.markets}
      />
      <Insights groups={p.data.analytics.products} names={p.products} />
      <Records {...p} mode="sales" />
    </>
  );
}
