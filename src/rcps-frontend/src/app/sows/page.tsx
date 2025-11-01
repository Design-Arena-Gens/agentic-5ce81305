"use client";
import { useMemo, useState } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { SOW } from "@/types/domain";

function makeId(prefix: string) { return `${prefix}_${Math.random().toString(36).slice(2, 10)}`; }

export default function SOWsPage() {
  const { sows, clients, projects, upsertSOW, deleteSOW } = useRCPS();
  const [filter, setFilter] = useState("");
  const filtered = useMemo(() => sows.filter(s => s.title.toLowerCase().includes(filter.toLowerCase())), [sows, filter]);
  const [draft, setDraft] = useState<Partial<SOW>>({ currency: "USD", billingModel: "Fixed" });

  function onSubmit() {
    if (!draft.title || !draft.clientId || !draft.startDate || !draft.endDate || draft.totalValue == null || !draft.currency || !draft.billingModel) return;
    upsertSOW({
      id: draft.id ?? makeId("sow"),
      clientId: draft.clientId,
      projectId: draft.projectId,
      title: draft.title,
      startDate: draft.startDate,
      endDate: draft.endDate,
      totalValue: Number(draft.totalValue),
      currency: draft.currency,
      billingModel: draft.billingModel,
    });
    setDraft({ currency: "USD", billingModel: "Fixed" });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>New SOW</CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-8 gap-2">
            <input className="border rounded px-3 py-2" placeholder="Title" value={draft.title ?? ""} onChange={(e)=>setDraft(p=>({...p,title:e.target.value}))} />
            <select className="border rounded px-3 py-2" value={draft.clientId ?? ""} onChange={(e)=>setDraft(p=>({...p,clientId:e.target.value}))}>
              <option value="">Select Client</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select className="border rounded px-3 py-2" value={draft.projectId ?? ""} onChange={(e)=>setDraft(p=>({...p,projectId:e.target.value}))}>
              <option value="">Optional Project</option>
              {projects.map(pr => <option key={pr.id} value={pr.id}>{pr.name}</option>)}
            </select>
            <input type="date" className="border rounded px-3 py-2" value={draft.startDate ?? ""} onChange={(e)=>setDraft(p=>({...p,startDate:e.target.value}))} />
            <input type="date" className="border rounded px-3 py-2" value={draft.endDate ?? ""} onChange={(e)=>setDraft(p=>({...p,endDate:e.target.value}))} />
            <input type="number" className="border rounded px-3 py-2" placeholder="Total Value" value={draft.totalValue ?? ""} onChange={(e)=>setDraft(p=>({...p,totalValue:Number(e.target.value)}))} />
            <select className="border rounded px-3 py-2" value={draft.billingModel ?? "Fixed"} onChange={(e)=>setDraft(p=>({...p,billingModel:e.target.value as SOW["billingModel"]}))}>
              {(["T&M","Fixed","Retainer"] as const).map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <Button onClick={onSubmit}>Save</Button>
          </div>
        </CardBody>
      </Card>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">SOWs</h1>
        <input className="border rounded px-3 py-2" placeholder="Filter" value={filter} onChange={(e)=>setFilter(e.target.value)} />
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Title</th>
                  <th className="p-2">Client</th>
                  <th className="p-2">Project</th>
                  <th className="p-2">Start</th>
                  <th className="p-2">End</th>
                  <th className="p-2">Value</th>
                  <th className="p-2">Billing</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id} className="border-b hover:bg-muted">
                    <td className="p-2">{s.title}</td>
                    <td className="p-2">{clients.find(c=>c.id===s.clientId)?.name}</td>
                    <td className="p-2">{s.projectId ? (projects.find(p=>p.id===s.projectId)?.name) : "?"}</td>
                    <td className="p-2">{s.startDate}</td>
                    <td className="p-2">{s.endDate}</td>
                    <td className="p-2">${s.totalValue.toLocaleString()} {s.currency}</td>
                    <td className="p-2">{s.billingModel}</td>
                    <td className="p-2">
                      <Button className="mr-2" onClick={()=>setDraft(s)}>Edit</Button>
                      <Button className="bg-red-600 hover:bg-red-700" onClick={()=>deleteSOW(s.id)}>Delete</Button>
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
