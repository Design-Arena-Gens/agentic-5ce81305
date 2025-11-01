"use client";
import { useMemo } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardBody } from "@/components/ui/Card";

export function KPIOverview() {
  const { projects, timesheets, invoices, crs } = useRCPS();
  const kpis = useMemo(() => {
    const activeProjects = projects.filter((p) => p.status === "Active").length;
    const totalHours = timesheets.reduce((s, t) => s + t.hours, 0);
    const revenue = invoices.reduce((s, i) => s + (i.status === "Paid" || i.status === "Sent" ? i.amountUSD : 0), 0);
    const openCRs = crs.filter((c) => c.status === "Proposed" || c.status === "Approved").length;
    return { activeProjects, totalHours, revenue, openCRs };
  }, [projects, timesheets, invoices, crs]);

  return (
    <>
      <Stat title="Active Projects" value={kpis.activeProjects} />
      <Stat title="Hours Logged (MTD)" value={kpis.totalHours.toFixed(1)} />
      <Stat title="Revenue (Open/Paid)" value={`$${kpis.revenue.toLocaleString()}`} />
      <Stat title="Open CRs" value={kpis.openCRs} />
    </>
  );
}

function Stat({ title, value }: { title: string; value: string | number }) {
  return (
    <Card>
      <CardBody>
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-2xl font-semibold mt-1">{value}</div>
      </CardBody>
    </Card>
  );
}
