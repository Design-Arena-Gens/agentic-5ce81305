"use client";
import { useMemo, useState } from "react";
import { useRCPS } from "@/lib/store";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Reminder } from "@/types/domain";

function makeId(prefix: string) { return `${prefix}_${Math.random().toString(36).slice(2, 10)}`; }

export default function RemindersPage() {
  const { reminders, upsertReminder, deleteReminder } = useRCPS();
  const [filter, setFilter] = useState("");
  const filtered = useMemo(() => reminders.filter(r => r.title.toLowerCase().includes(filter.toLowerCase())), [reminders, filter]);
  const [draft, setDraft] = useState<Partial<Reminder>>({ date: new Date().toISOString().slice(0,10), type: "InvoiceDue" });

  function onSubmit() {
    if (!draft.title || !draft.date || !draft.type) return;
    upsertReminder({
      id: draft.id ?? makeId("rem"),
      title: draft.title,
      date: draft.date,
      type: draft.type,
      relatedId: draft.relatedId,
    });
    setDraft({ date: new Date().toISOString().slice(0,10), type: "InvoiceDue" });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>New Reminder</CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-6 gap-2">
            <input className="border rounded px-3 py-2" placeholder="Title" value={draft.title ?? ""} onChange={(e)=>setDraft(p=>({...p,title:e.target.value}))} />
            <input type="date" className="border rounded px-3 py-2" value={draft.date ?? ""} onChange={(e)=>setDraft(p=>({...p,date:e.target.value}))} />
            <select className="border rounded px-3 py-2" value={draft.type ?? "InvoiceDue"} onChange={(e)=>setDraft(p=>({...p,type:e.target.value as Reminder["type"]}))}>
              {(["InvoiceDue","ProjectEnd","CRPending"] as const).map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <input className="border rounded px-3 py-2" placeholder="Related Id (optional)" value={draft.relatedId ?? ""} onChange={(e)=>setDraft(p=>({...p,relatedId:e.target.value}))} />
            <div />
            <Button onClick={onSubmit}>Save</Button>
          </div>
        </CardBody>
      </Card>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Reminders</h1>
        <input className="border rounded px-3 py-2" placeholder="Filter" value={filter} onChange={(e)=>setFilter(e.target.value)} />
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Date</th>
                  <th className="p-2">Type</th>
                  <th className="p-2">Title</th>
                  <th className="p-2">Related</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id} className="border-b hover:bg-muted">
                    <td className="p-2">{r.date}</td>
                    <td className="p-2">{r.type}</td>
                    <td className="p-2">{r.title}</td>
                    <td className="p-2">{r.relatedId ?? "?"}</td>
                    <td className="p-2">
                      <Button className="mr-2" onClick={()=>setDraft(r)}>Edit</Button>
                      <Button className="bg-red-600 hover:bg-red-700" onClick={()=>deleteReminder(r.id)}>Delete</Button>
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
