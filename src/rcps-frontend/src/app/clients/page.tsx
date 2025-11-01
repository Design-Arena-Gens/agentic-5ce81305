"use client";
import { useMemo, useState } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Client } from "@/types/domain";

function makeId(prefix: string) { return `${prefix}_${Math.random().toString(36).slice(2, 10)}`; }

export default function ClientsPage() {
  const { clients, upsertClient, deleteClient } = useRCPS();
  const [filter, setFilter] = useState("");
  const filtered = useMemo(() => clients.filter(c => c.name.toLowerCase().includes(filter.toLowerCase())), [clients, filter]);

  const [draft, setDraft] = useState<Partial<Client>>({});

  function onSubmit() {
    if (!draft.name || !draft.accountManager) return;
    upsertClient({
      id: draft.id ?? makeId("cli"),
      name: draft.name,
      accountManager: draft.accountManager,
      industry: draft.industry ?? "",
      billingEmail: draft.billingEmail ?? "",
    });
    setDraft({});
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>New Client</CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-5 gap-2">
            <input className="border rounded px-3 py-2" placeholder="Name" value={draft.name ?? ""} onChange={(e)=>setDraft(p=>({...p,name:e.target.value}))} />
            <input className="border rounded px-3 py-2" placeholder="Account Manager" value={draft.accountManager ?? ""} onChange={(e)=>setDraft(p=>({...p,accountManager:e.target.value}))} />
            <input className="border rounded px-3 py-2" placeholder="Industry" value={draft.industry ?? ""} onChange={(e)=>setDraft(p=>({...p,industry:e.target.value}))} />
            <input className="border rounded px-3 py-2" placeholder="Billing Email" value={draft.billingEmail ?? ""} onChange={(e)=>setDraft(p=>({...p,billingEmail:e.target.value}))} />
            <Button onClick={onSubmit}>Save</Button>
          </div>
        </CardBody>
      </Card>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Clients</h1>
        <input className="border rounded px-3 py-2" placeholder="Filter" value={filter} onChange={(e)=>setFilter(e.target.value)} />
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Name</th>
                  <th className="p-2">Account Manager</th>
                  <th className="p-2">Industry</th>
                  <th className="p-2">Billing Email</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id} className="border-b hover:bg-muted">
                    <td className="p-2">{c.name}</td>
                    <td className="p-2">{c.accountManager}</td>
                    <td className="p-2">{c.industry}</td>
                    <td className="p-2">{c.billingEmail}</td>
                    <td className="p-2">
                      <Button className="mr-2" onClick={()=>setDraft(c)}>Edit</Button>
                      <Button className="bg-red-600 hover:bg-red-700" onClick={()=>deleteClient(c.id)}>Delete</Button>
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
