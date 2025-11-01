"use client";
import { useMemo, useState } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/types/domain";

function makeId(prefix: string) { return `${prefix}_${Math.random().toString(36).slice(2, 10)}`; }

export default function ProjectsPage() {
  const { projects, clients, upsertProject, deleteProject } = useRCPS();
  const [filter, setFilter] = useState("");
  const filtered = useMemo(() => projects.filter(p => p.name.toLowerCase().includes(filter.toLowerCase())), [projects, filter]);
  const [draft, setDraft] = useState<Partial<Project>>({ status: "Planned", rateCardUSDPerHour: 180 });

  function onSubmit() {
    if (!draft.name || !draft.clientId || !draft.pm || !draft.status || !draft.rateCardUSDPerHour) return;
    upsertProject({
      id: draft.id ?? makeId("prj"),
      clientId: draft.clientId,
      name: draft.name,
      status: draft.status,
      startDate: draft.startDate ?? new Date().toISOString().slice(0,10),
      endDate: draft.endDate,
      pm: draft.pm,
      rateCardUSDPerHour: Number(draft.rateCardUSDPerHour),
    });
    setDraft({ status: "Planned", rateCardUSDPerHour: 180 });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>New Project</CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-6 gap-2">
            <input className="border rounded px-3 py-2" placeholder="Name" value={draft.name ?? ""} onChange={(e)=>setDraft(p=>({...p,name:e.target.value}))} />
            <select className="border rounded px-3 py-2" value={draft.clientId ?? ""} onChange={(e)=>setDraft(p=>({...p,clientId:e.target.value}))}>
              <option value="">Select Client</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select className="border rounded px-3 py-2" value={draft.status ?? "Planned"} onChange={(e)=>setDraft(p=>({...p,status:e.target.value as Project["status"]}))}>
              {(["Planned","Active","On Hold","Completed"] as const).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <input className="border rounded px-3 py-2" placeholder="PM" value={draft.pm ?? ""} onChange={(e)=>setDraft(p=>({...p,pm:e.target.value}))} />
            <input type="number" className="border rounded px-3 py-2" placeholder="Rate (USD/hr)" value={draft.rateCardUSDPerHour ?? 180} onChange={(e)=>setDraft(p=>({...p,rateCardUSDPerHour:Number(e.target.value)}))} />
            <Button onClick={onSubmit}>Save</Button>
          </div>
        </CardBody>
      </Card>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Projects</h1>
        <input className="border rounded px-3 py-2" placeholder="Filter" value={filter} onChange={(e)=>setFilter(e.target.value)} />
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Name</th>
                  <th className="p-2">Client</th>
                  <th className="p-2">PM</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Rate (USD/hr)</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id} className="border-b hover:bg-muted">
                    <td className="p-2">{p.name}</td>
                    <td className="p-2">{clients.find(c=>c.id===p.clientId)?.name}</td>
                    <td className="p-2">{p.pm}</td>
                    <td className="p-2">{p.status}</td>
                    <td className="p-2">${p.rateCardUSDPerHour}</td>
                    <td className="p-2">
                      <Button className="mr-2" onClick={()=>setDraft(p)}>Edit</Button>
                      <Button className="bg-red-600 hover:bg-red-700" onClick={()=>deleteProject(p.id)}>Delete</Button>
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
