"use client";
import { useMemo } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";

export default function RevenuePage() {
  const { invoices, timesheets, projects } = useRCPS();
  const totals = useMemo(() => {
    const recognized = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.amountUSD, 0);
    const open = invoices.filter(i => i.status === "Sent").reduce((s, i) => s + i.amountUSD, 0);
    const cost = timesheets.reduce((s, t) => s + t.hours * t.costRateUSDPerHour, 0);
    const billable = timesheets.reduce((s, t) => s + t.hours * (projects.find(p=>p.id===t.projectId)?.rateCardUSDPerHour ?? 0), 0);
    const margin = (recognized + open) - cost;
    return { recognized, open, cost, billable, margin };
  }, [invoices, timesheets, projects]);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Revenue Recognition</h1>
      <div className="grid md:grid-cols-5 gap-4">
        <Metric label="Recognized (Paid)" value={totals.recognized} />
        <Metric label="Open (Sent)" value={totals.open} />
        <Metric label="Billable (Implied)" value={totals.billable} />
        <Metric label="Cost" value={totals.cost} />
        <Metric label="Margin" value={totals.margin} />
      </div>

      <Card>
        <CardHeader>Notes</CardHeader>
        <CardBody>
          Values are computed from invoices and timesheets. Recognized is the sum of paid invoices; Open is sent but unpaid; Billable is hours ? project rate; Cost is hours ? cost rate.
        </CardBody>
      </Card>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardBody>
        <div className="text-sm text-gray-500">{label}</div>
        <div className="text-2xl font-semibold mt-1">${value.toLocaleString()}</div>
      </CardBody>
    </Card>
  );
}
