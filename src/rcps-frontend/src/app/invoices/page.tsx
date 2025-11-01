"use client";
import { useMemo, useState } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Invoice } from "@/types/domain";

function makeId(prefix: string) { return `${prefix}_${Math.random().toString(36).slice(2, 10)}`; }

export default function InvoicesPage() {
  const { invoices, clients, projects, sows, upsertInvoice, deleteInvoice } = useRCPS();
  const [filter, setFilter] = useState("");
  const filtered = useMemo(() => invoices.filter(i => i.status.toLowerCase().includes(filter.toLowerCase())), [invoices, filter]);
  const [draft, setDraft] = useState<Partial<Invoice>>({ issueDate: new Date().toISOString().slice(0,10), dueDate: new Date(Date.now()+1000*60*60*24*30).toISOString().slice(0,10), status: "Draft" });

  function onSubmit() {
    if (!draft.clientId || draft.amountUSD == null || !draft.issueDate || !draft.dueDate || !draft.status) return;
    upsertInvoice({
      id: draft.id ?? makeId("inv"),
      clientId: draft.clientId,
      projectId: draft.projectId,
      sowId: draft.sowId,
      amountUSD: Number(draft.amountUSD),
      issueDate: draft.issueDate,
      dueDate: draft.dueDate,
      status: draft.status,
    });
    setDraft({ issueDate: new Date().toISOString().slice(0,10), dueDate: new Date(Date.now()+1000*60*60*24*30).toISOString().slice(0,10), status: "Draft" });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>New Invoice</CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-8 gap-2">
            <select className="border rounded px-3 py-2" value={draft.clientId ?? ""} onChange={(e)=>setDraft(p=>({...p,clientId:e.target.value}))}>
              <option value="">Select Client</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select className="border rounded px-3 py-2" value={draft.projectId ?? ""} onChange={(e)=>setDraft(p=>({...p,projectId:e.target.value}))}>
              <option value="">Optional Project</option>
              {projects.map(pr => <option key={pr.id} value={pr.id}>{pr.name}</option>)}
            </select>
            <select className="border rounded px-3 py-2" value={draft.sowId ?? ""} onChange={(e)=>setDraft(p=>({...p,sowId:e.target.value}))}>
              <option value="">Optional SOW</option>
              {sows.map(sw => <option key={sw.id} value={sw.id}>{sw.title}</option>)}
            </select>
            <input type="date" className="border rounded px-3 py-2" value={draft.issueDate ?? ""} onChange={(e)=>setDraft(p=>({...p,issueDate:e.target.value}))} />
            <input type="date" className="border rounded px-3 py-2" value={draft.dueDate ?? ""} onChange={(e)=>setDraft(p=>({...p,dueDate:e.target.value}))} />
            <input type="number" className="border rounded px-3 py-2" placeholder="Amount USD" value={draft.amountUSD ?? ""} onChange={(e)=>setDraft(p=>({...p,amountUSD:Number(e.target.value)}))} />
            <select className="border rounded px-3 py-2" value={draft.status ?? "Draft"} onChange={(e)=>setDraft(p=>({...p,status:e.target.value as Invoice["status"]}))}>
              {(["Draft","Sent","Paid","Overdue"] as const).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <Button onClick={onSubmit}>Save</Button>
          </div>
        </CardBody>
      </Card>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Invoices</h1>
        <input className="border rounded px-3 py-2" placeholder="Filter by status" value={filter} onChange={(e)=>setFilter(e.target.value)} />
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Client</th>
                  <th className="p-2">Project</th>
                  <th className="p-2">SOW</th>
                  <th className="p-2">Issue</th>
                  <th className="p-2">Due</th>
                  <th className="p-2">Amount</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(i => (
                  <tr key={i.id} className="border-b hover:bg-muted">
                    <td className="p-2">{clients.find(c=>c.id===i.clientId)?.name}</td>
                    <td className="p-2">{i.projectId ? projects.find(p=>p.id===i.projectId)?.name : "?"}</td>
                    <td className="p-2">{i.sowId ? sows.find(s=>s.id===i.sowId)?.title : "?"}</td>
                    <td className="p-2">{i.issueDate}</td>
                    <td className="p-2">{i.dueDate}</td>
                    <td className="p-2">${i.amountUSD.toLocaleString()}</td>
                    <td className="p-2">{i.status}</td>
                    <td className="p-2">
                      <Button className="mr-2" onClick={()=>setDraft(i)}>Edit</Button>
                      <Button className="bg-red-600 hover:bg-red-700" onClick={()=>deleteInvoice(i.id)}>Delete</Button>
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
