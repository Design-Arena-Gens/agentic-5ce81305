"use client";
import { useMemo, useState } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { TimesheetEntry } from "@/types/domain";

function makeId(prefix: string) { return `${prefix}_${Math.random().toString(36).slice(2, 10)}`; }

export default function TimesheetsPage() {
  const { timesheets, projects, upsertTimesheet, deleteTimesheet } = useRCPS();
  const [filter, setFilter] = useState("");
  const filtered = useMemo(() => timesheets.filter(t => t.user.toLowerCase().includes(filter.toLowerCase())), [timesheets, filter]);
  const [draft, setDraft] = useState<Partial<TimesheetEntry>>({ date: new Date().toISOString().slice(0,10), hours: 1, costRateUSDPerHour: 80 });

  function onSubmit() {
    if (!draft.user || !draft.projectId || !draft.date || draft.hours == null || draft.costRateUSDPerHour == null) return;
    upsertTimesheet({
      id: draft.id ?? makeId("ts"),
      user: draft.user,
      projectId: draft.projectId,
      date: draft.date,
      hours: Number(draft.hours),
      costRateUSDPerHour: Number(draft.costRateUSDPerHour),
    });
    setDraft({ date: new Date().toISOString().slice(0,10), hours: 1, costRateUSDPerHour: 80 });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>Log Time</CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-7 gap-2">
            <input className="border rounded px-3 py-2" placeholder="User" value={draft.user ?? ""} onChange={(e)=>setDraft(p=>({...p,user:e.target.value}))} />
            <select className="border rounded px-3 py-2" value={draft.projectId ?? ""} onChange={(e)=>setDraft(p=>({...p,projectId:e.target.value}))}>
              <option value="">Select Project</option>
              {projects.map(pr => <option key={pr.id} value={pr.id}>{pr.name}</option>)}
            </select>
            <input type="date" className="border rounded px-3 py-2" value={draft.date ?? ""} onChange={(e)=>setDraft(p=>({...p,date:e.target.value}))} />
            <input type="number" step="0.1" className="border rounded px-3 py-2" placeholder="Hours" value={draft.hours ?? 1} onChange={(e)=>setDraft(p=>({...p,hours:Number(e.target.value)}))} />
            <input type="number" className="border rounded px-3 py-2" placeholder="Cost Rate USD/hr" value={draft.costRateUSDPerHour ?? 80} onChange={(e)=>setDraft(p=>({...p,costRateUSDPerHour:Number(e.target.value)}))} />
            <div />
            <Button onClick={onSubmit}>Save</Button>
          </div>
        </CardBody>
      </Card>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Timesheets</h1>
        <input className="border rounded px-3 py-2" placeholder="Filter by user" value={filter} onChange={(e)=>setFilter(e.target.value)} />
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">User</th>
                  <th className="p-2">Project</th>
                  <th className="p-2">Date</th>
                  <th className="p-2">Hours</th>
                  <th className="p-2">Cost USD</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(t => (
                  <tr key={t.id} className="border-b hover:bg-muted">
                    <td className="p-2">{t.user}</td>
                    <td className="p-2">{projects.find(p=>p.id===t.projectId)?.name}</td>
                    <td className="p-2">{t.date}</td>
                    <td className="p-2">{t.hours}</td>
                    <td className="p-2">${(t.hours * t.costRateUSDPerHour).toFixed(2)}</td>
                    <td className="p-2">
                      <Button className="mr-2" onClick={()=>setDraft(t)}>Edit</Button>
                      <Button className="bg-red-600 hover:bg-red-700" onClick={()=>deleteTimesheet(t.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
