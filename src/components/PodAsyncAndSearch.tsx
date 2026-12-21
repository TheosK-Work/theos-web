"use client";
import { useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { AsyncUpdate, Pod } from "@/lib/podStore";

export function PodAsyncTab({ logs, userName, focus, onFocusChange, onAdd }: {
  logs: AsyncUpdate[]; userName: string; focus: string;
  onFocusChange: (f: string) => void; onAdd: (item: AsyncUpdate) => void;
}) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<"STANDUP" | "HANDOFF">("STANDUP");
  const [shipped, setShipped] = useState("");
  const [next, setNext] = useState("");
  const [blocker, setBlocker] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shipped.trim()) return;
    onAdd({ id: String(Date.now()), kind, author: userName, shipped: shipped.trim(), next: next.trim() || "Continuing sprint", blocker: blocker.trim() || "None", time: "Just now" });
    setShipped(""); setNext(""); setBlocker(""); setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="glass-tile rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="font-semibold text-[#0A0A0A]">Your Focus:</span>
          <select value={focus} onChange={(e) => onFocusChange(e.target.value)} className="bg-transparent font-medium text-[#2563EB] outline-none cursor-pointer">
            <option>Available for Pairing</option>
            <option>Deep Work — DND</option>
            <option>Async Only</option>
          </select>
        </div>
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> {open ? "Close" : "Check-In / Handoff"}
        </button>
      </div>

      {open && (
        <form onSubmit={submit} className="liquid-glass rounded-2xl p-5 space-y-2.5">
          <div className="flex gap-1.5">
            {(["STANDUP", "HANDOFF"] as const).map((k) => (
              <button key={k} type="button" onClick={() => setKind(k)} className={`text-[10px] font-bold px-3 py-1 rounded-lg cursor-pointer ${kind === k ? "bg-[#2563EB] text-white" : "bg-white/80 text-slate-600"}`}>{k}</button>
            ))}
          </div>
          <input value={shipped} onChange={(e) => setShipped(e.target.value)} placeholder={kind === "STANDUP" ? "What did you ship?" : "Current state / branch for handoff..."} className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <div className="grid sm:grid-cols-2 gap-2">
            <input value={next} onChange={(e) => setNext(e.target.value)} placeholder="What's next?" className="rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
            <input value={blocker} onChange={(e) => setBlocker(e.target.value)} placeholder="Any blockers?" className="rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          </div>
          <button type="submit" className="px-5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer">Post Update</button>
        </form>
      )}

      <div className="space-y-2.5">
        {logs.map((l) => (
          <div key={l.id} className="glass-tile rounded-2xl p-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#2563EB]/10 text-[#2563EB]">{l.kind}</span>
                <span className="font-semibold text-[#0A0A0A]">{l.author}</span>
              </div>
              <span className="text-[11px] text-slate-400">{l.time}</span>
            </div>
            <p className="text-xs text-slate-800"><span className="font-semibold">Shipped:</span> {l.shipped}</p>
            <p className="text-xs text-slate-600"><span className="font-semibold">Next:</span> {l.next} • <span className="font-semibold">Blocker:</span> {l.blocker}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export function PodSearchModal({ pod, onClose }: { pod: Pod; onClose: () => void }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const hits = query
    ? [
        ...(pod.rfcs || []).filter((r) => r.title.toLowerCase().includes(query)).map((r) => `${r.kind}: ${r.title}`),
        ...(pod.tasks || []).filter((t) => t.title.toLowerCase().includes(query) || t.code.toLowerCase().includes(query)).map((t) => `${t.code}: ${t.title}`),
        ...pod.entries.filter((e) => e.title.toLowerCase().includes(query)).map((e) => `Research: ${e.title}`),
        ...pod.resources.filter((r) => r.title.toLowerCase().includes(query)).map((r) => `Link: ${r.title}`),
      ]
    : [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
      <div className="liquid-glass rounded-2xl w-full max-w-lg p-5 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-900/10 pb-3">
          <Search className="w-4 h-4 text-[#2563EB]" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search RFCs, ADRs, tasks, research..." className="flex-1 bg-transparent text-sm outline-none" />
          <button onClick={onClose} className="text-slate-500 hover:text-[#0A0A0A] cursor-pointer"><X className="w-4 h-4" /></button>
        </div>
        {query ? (
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {hits.length === 0 ? <p className="text-xs text-slate-500">No matches found.</p> : hits.map((h, i) => (
              <div key={i} className="rounded-xl bg-white/75 px-3.5 py-2 text-xs font-medium text-[#0A0A0A]">{h}</div>
            ))}
          </div>
        ) : (
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Recent Audit Trail</p>
            {(pod.audit || []).slice(0, 4).map((a, i) => (
              <p key={i} className="text-xs text-slate-600">• {a}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
