"use client";
import { useMemo, useState } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { ChangeRequest } from "@/types/domain";

function makeId(prefix: string) { return `${prefix}_${Math.random().toString(36).slice(2, 10)}`; }

export default function CRsPage() {
  const { crs, projects, upsertCR, deleteCR } = useRCPS();
  const [filter, setFilter] = useState("");
  const filtered = useMemo(() => crs.filter(c => c.title.toLowerCase().includes(filter.toLowerCase())), [crs, filter]);
  const [draft, setDraft] = useState<Partial<ChangeRequest>>({ status: "Proposed" });

  function onSubmit() {
    if (!draft.title || !draft.projectId || draft.estimateHours == null || draft.priceUSD == null || !draft.status) return;
    upsertCR({
      id: draft.id ?? makeId("cr"),
      projectId: draft.projectId,
      title: draft.title,
      status: draft.status,
      estimateHours: Number(draft.estimateHours),
      priceUSD: Number(draft.priceUSD),
    });
    setDraft({ status: "Proposed" });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>New Change Request</CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-6 gap-2">
            <input className="border rounded px-3 py-2" placeholder="Title" value={draft.title ?? ""} onChange={(e)=>setDraft(p=>({...p,title:e.target.value}))} />
            <select className="border rounded px-3 py-2" value={draft.projectId ?? ""} onChange={(e)=>setDraft(p=>({...p,projectId:e.target.value}))}>
              <option value="">Select Project</option>
              {projects.map(pr => <option key={pr.id} value={pr.id}>{pr.name}</option>)}
            </select>
            <select className="border rounded px-3 py-2" value={draft.status ?? "Proposed"} onChange={(e)=>setDraft(p=>({...p,status:e.target.value as ChangeRequest["status"]}))}>
              {(["Proposed","Approved","Rejected","Delivered"] as const).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <input type="number" className="border rounded px-3 py-2" placeholder="Estimate Hours" value={draft.estimateHours ?? ""} onChange={(e)=>setDraft(p=>({...p,estimateHours:Number(e.target.value)}))} />
            <input type="number" className="border rounded px-3 py-2" placeholder="Price USD" value={draft.priceUSD ?? ""} onChange={(e)=>setDraft(p=>({...p,priceUSD:Number(e.target.value)}))} />
            <Button onClick={onSubmit}>Save</Button>
          </div>
        </CardBody>
      </Card>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Change Requests</h1>
        <input className="border rounded px-3 py-2" placeholder="Filter" value={filter} onChange={(e)=>setFilter(e.target.value)} />
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Title</th>
                  <th className="p-2">Project</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Estimate (hrs)</th>
                  <th className="p-2">Price (USD)</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id} className="border-b hover:bg-muted">
                    <td className="p-2">{c.title}</td>
                    <td className="p-2">{projects.find(p=>p.id===c.projectId)?.name}</td>
                    <td className="p-2">{c.status}</td>
                    <td className="p-2">{c.estimateHours}</td>
                    <td className="p-2">${c.priceUSD}</td>
                    <td className="p-2">
                      <Button className="mr-2" onClick={()=>setDraft(c)}>Edit</Button>
                      <Button className="bg-red-600 hover:bg-red-700" onClick={()=>deleteCR(c.id)}>Delete</Button>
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
