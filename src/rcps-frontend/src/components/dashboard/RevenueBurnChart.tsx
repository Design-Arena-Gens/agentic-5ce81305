"use client";
import { useMemo } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export function RevenueBurnChart() {
  const { timesheets, projects } = useRCPS();

  const data = useMemo(() => {
    const byDate = new Map<string, number>();
    timesheets.forEach((t) => {
      const billable = t.hours * (projects.find((p) => p.id === t.projectId)?.rateCardUSDPerHour ?? 0);
      byDate.set(t.date, (byDate.get(t.date) ?? 0) + billable);
    });
    return Array.from(byDate.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, value]) => ({ date, value }));
  }, [timesheets, projects]);

  return (
    <Card>
      <CardHeader>Revenue Burn (Daily)</CardHeader>
      <CardBody>
        <div className="h-72">
          <ResponsiveContainer>
            <LineChart data={data} margin={{ left: 8, right: 8 }}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
              <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}
