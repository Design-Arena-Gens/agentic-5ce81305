"use client";
import { useMemo } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export function ProfitabilityChart() {
  const { projects, timesheets, invoices } = useRCPS();

  const data = useMemo(() => {
    return projects.map((p) => {
      const revenue = invoices
        .filter((i) => i.projectId === p.id)
        .reduce((s, i) => s + (i.status !== "Draft" ? i.amountUSD : 0), 0);
      const cost = timesheets
        .filter((t) => t.projectId === p.id)
        .reduce((s, t) => s + t.hours * t.costRateUSDPerHour, 0);
      const margin = revenue - cost;
      const marginPct = revenue > 0 ? (margin / revenue) * 100 : 0;
      return { name: p.name, revenue, cost, margin, marginPct: Math.round(marginPct) };
    });
  }, [projects, timesheets, invoices]);

  return (
    <Card>
      <CardHeader>Project Profitability</CardHeader>
      <CardBody>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={data} margin={{ left: 8, right: 8 }}>
              <XAxis dataKey="name" hide={false} />
              <YAxis />
              <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
              <Bar dataKey="revenue" fill="#60a5fa" name="Revenue" />
              <Bar dataKey="cost" fill="#f97316" name="Cost" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}
