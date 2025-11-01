"use client";
import { KPIOverview } from "@/components/dashboard/KPIOverview";
import { ProfitabilityChart } from "@/components/dashboard/ProfitabilityChart";
import { RevenueBurnChart } from "@/components/dashboard/RevenueBurnChart";
import { useSeed } from "@/lib/seed";

export default function Page() {
  useSeed();
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <KPIOverview />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <ProfitabilityChart />
        <RevenueBurnChart />
      </div>
    </div>
  );
}
