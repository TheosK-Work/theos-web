"use client";
import { useState } from "react";
import { Plus, GitPullRequest, CheckCircle2, Lock } from "lucide-react";
import { KanbanTask, RfcDoc } from "@/lib/podStore";

export function PodRfcTab({ rfcs, userName, isLead, onUpdate }: {
  rfcs: RfcDoc[]; userName: string; isLead: boolean; onUpdate: (next: RfcDoc[], auditMsg: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<"RFC" | "ADR">("RFC");
  const [title, setTitle] = useState("");
  const [context, setContext] = useState("");
  const [tradeoffs, setTradeoffs] = useState("");

  const addDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !context.trim()) return;
    const doc: RfcDoc = { id: String(Date.now()), kind, title: title.trim(), status: "DRAFT", author: userName, context: context.trim(), tradeoffs: tradeoffs.trim() || "None logged", updated: "Just now" };
    onUpdate([doc, ...rfcs], `${userName} created ${kind}: ${doc.title}`);
    setTitle(""); setContext(""); setTradeoffs(""); setOpen(false);
  };

  const cycleStatus = (id: string) => {
    const order: RfcDoc["status"][] = ["DRAFT", "UNDER_REVIEW", "APPROVED", "DEPRECATED"];
    let msg = "";
    const next = rfcs.map((r) => {
      if (r.id !== id) return r;
      const status = order[(order.indexOf(r.status) + 1) % order.length];
      msg = `${userName} marked ${r.title} as ${status}`;
      return { ...r, status, updated: "Just now" };
    });
    onUpdate(next, msg);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{rfcs.length} living specs & decisions</p>
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> {open ? "Close" : "New RFC / ADR"}
        </button>
      </div>
      {open && (
        <form onSubmit={addDoc} className="liquid-glass rounded-2xl p-5 space-y-2.5">
          <div className="flex gap-1.5">
            {(["RFC", "ADR"] as const).map((k) => (
              <button key={k} type="button" onClick={() => setKind(k)} className={`text-[10px] font-bold px-3 py-1 rounded-lg cursor-pointer ${kind === k ? "bg-[#2563EB] text-white" : "bg-white/80 text-slate-600"}`}>{k}</button>
            ))}
          </div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Proposal or Decision Title" className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs font-semibold outline-none" />
          <textarea rows={2} value={context} onChange={(e) => setContext(e.target.value)} placeholder="Architecture context & proposal..." className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <div className="flex gap-2">
            <input value={tradeoffs} onChange={(e) => setTradeoffs(e.target.value)} placeholder="Alternatives considered & trade-offs accepted..." className="flex-1 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer">Publish</button>
          </div>
        </form>
      )}
      <div className="space-y-2.5">
        {rfcs.map((r) => (
          <div key={r.id} className="glass-tile rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#0A0A0A] text-white">{r.kind}</span>
                <h3 className="font-semibold text-sm text-[#0A0A0A]">{r.title}</h3>
              </div>
              <button onClick={() => isLead && cycleStatus(r.id)} title={isLead ? "Click to change status" : ""}
                className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#2563EB]/12 text-[#2563EB] ${isLead ? "cursor-pointer hover:bg-[#2563EB] hover:text-white" : ""}`}>
                {r.status.replace("_", " ")}
              </button>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{r.context}</p>
            <p className="text-[11px] text-slate-500"><span className="font-semibold">Trade-offs:</span> {r.tradeoffs} • {r.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export function PodBoardTab({ tasks, userName, onUpdate }: {
  tasks: KanbanTask[]; userName: string; onUpdate: (next: KanbanTask[], auditMsg: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [blockedBy, setBlockedBy] = useState("");
  const [prUrl, setPrUrl] = useState("");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const code = `TSK-${101 + tasks.length}`;
    const task: KanbanTask = { id: String(Date.now()), code, title: title.trim(), owner: userName, status: "TODO", blockedBy: blockedBy.trim() || undefined, prUrl: prUrl.trim() || undefined };
    onUpdate([task, ...tasks], `${userName} created ${code}: ${task.title}`);
    setTitle(""); setBlockedBy(""); setPrUrl(""); setOpen(false);
  };

  const mergePr = (id: string) => {
    let msg = "";
    const next = tasks.map((t) => {
      if (t.id !== id) return t;
      msg = `GitHub PR Merged → ${t.code} auto-shipped`;
      return { ...t, status: "SHIPPED" as const };
    });
    onUpdate(next, msg);
  };

  const advance = (id: string) => {
    const order: KanbanTask["status"][] = ["TODO", "IN_PROGRESS", "SHIPPED"];
    const next = tasks.map((t) => t.id === id ? { ...t, status: order[(order.indexOf(t.status) + 1) % 3] } : t);
    onUpdate(next, `${userName} updated task status`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{tasks.length} sprint tickets</p>
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> {open ? "Close" : "New Ticket"}
        </button>
      </div>
      {open && (
        <form onSubmit={addTask} className="liquid-glass rounded-2xl p-5 grid sm:grid-cols-6 gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ticket title" className="sm:col-span-3 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <input value={blockedBy} onChange={(e) => setBlockedBy(e.target.value)} placeholder="Blocked by (TSK-101)" className="sm:col-span-1 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <input value={prUrl} onChange={(e) => setPrUrl(e.target.value)} placeholder="PR URL" className="sm:col-span-1 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <button type="submit" className="rounded-xl bg-[#2563EB] text-white text-xs font-semibold py-2 cursor-pointer">Add</button>
        </form>
      )}
      <div className="space-y-2.5">
        {tasks.map((t) => (
          <div key={t.id} className="glass-tile rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold text-[#2563EB]">{t.code}</span>
                <p className="text-sm font-semibold text-[#0A0A0A]">{t.title}</p>
                {t.blockedBy && <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-700"><Lock className="w-2.5 h-2.5" /> {t.blockedBy}</span>}
              </div>
              <p className="text-xs text-slate-500">Owner: {t.owner}</p>
            </div>
            <div className="flex items-center gap-2">
              {t.status !== "SHIPPED" && (
                <button onClick={() => mergePr(t.id)} className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 hover:bg-emerald-600 hover:text-white transition cursor-pointer">
                  <GitPullRequest className="w-3 h-3" /> Sync PR Merge
                </button>
              )}
              <button onClick={() => advance(t.id)} className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-white/85 border border-white text-slate-700 cursor-pointer">
                {t.status === "SHIPPED" && <CheckCircle2 className="w-3 h-3 text-emerald-600" />} {t.status.replace("_", " ")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
