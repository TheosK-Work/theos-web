"use client";
import { useState } from "react";
import { Plus, Send, CheckCircle2, Circle, Clock } from "lucide-react";
import { DebatePost, MilestoneItem, PodMember } from "@/lib/podStore";

export function PodMilestonesTab({ milestones, isLead, onUpdate }: {
  milestones: MilestoneItem[]; isLead: boolean; onUpdate: (next: MilestoneItem[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [owner, setOwner] = useState("");
  const [due, setDue] = useState("");

  const addMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onUpdate([...milestones, { id: String(Date.now()), title: title.trim(), owner: owner.trim() || "Pod Team", due: due.trim() || "TBD", status: "TODO" }]);
    setTitle(""); setOwner(""); setDue(""); setOpen(false);
  };

  const cycleStatus = (id: string) => {
    const order: MilestoneItem["status"][] = ["TODO", "IN_PROGRESS", "SHIPPED"];
    onUpdate(milestones.map((m) => m.id === id ? { ...m, status: order[(order.indexOf(m.status) + 1) % 3] } : m));
  };

  const shippedCount = milestones.filter((m) => m.status === "SHIPPED").length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{shippedCount} of {milestones.length} shipped</p>
        {isLead && (
          <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> {open ? "Close" : "Add Milestone"}
          </button>
        )}
      </div>
      {open && (
        <form onSubmit={addMilestone} className="liquid-glass rounded-2xl p-5 grid sm:grid-cols-6 gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Deliverable title" className="sm:col-span-3 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <input value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Owner" className="sm:col-span-1 rounded-xl bg-white/85 border border-white px-3 py-2 text-xs outline-none" />
          <input value={due} onChange={(e) => setDue(e.target.value)} placeholder="Due" className="sm:col-span-1 rounded-xl bg-white/85 border border-white px-3 py-2 text-xs outline-none" />
          <button type="submit" className="rounded-xl bg-[#2563EB] text-white text-xs font-semibold py-2 cursor-pointer">Save</button>
        </form>
      )}
      <div className="space-y-2.5">
        {milestones.map((m) => (
          <div key={m.id} className="glass-tile rounded-2xl px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button onClick={() => cycleStatus(m.id)} title="Click to advance status" className="cursor-pointer shrink-0">
                {m.status === "SHIPPED" ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : m.status === "IN_PROGRESS" ? <Clock className="w-4 h-4 text-[#2563EB]" /> : <Circle className="w-4 h-4 text-slate-400" />}
              </button>
              <div className="truncate">
                <p className={`text-sm font-semibold truncate ${m.status === "SHIPPED" ? "line-through text-slate-400" : "text-[#0A0A0A]"}`}>{m.title}</p>
                <p className="text-xs text-slate-500">{m.owner} • Due {m.due}</p>
              </div>
            </div>
            <button onClick={() => cycleStatus(m.id)} className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-white/80 border border-white text-slate-700 cursor-pointer shrink-0">
              {m.status.replace("_", " ")}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export function PodDebateTab({ debates, userName, onAddDebate }: {
  debates: DebatePost[]; userName: string; onAddDebate: (post: DebatePost) => void;
}) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(debates[0]?.topic || "");
  const [stance, setStance] = useState<"PROPOSAL" | "COUNTER" | "SYNTHESIS">("PROPOSAL");
  const [body, setBody] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    onAddDebate({ id: String(Date.now()), topic: topic.trim() || "General Topic", stance, author: userName, body: body.trim(), time: "Just now" });
    setBody(""); setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{debates.length} positions</p>
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> {open ? "Close" : "Add Position"}
        </button>
      </div>
      {open && (
        <form onSubmit={submit} className="liquid-glass rounded-2xl p-5 space-y-3">
          <div className="flex gap-1.5">
            {(["PROPOSAL", "COUNTER", "SYNTHESIS"] as const).map((s) => (
              <button key={s} type="button" onClick={() => setStance(s)} className={`text-[10px] font-semibold px-3 py-1 rounded-lg cursor-pointer ${stance === s ? "bg-[#2563EB] text-white" : "bg-white/80 text-slate-600"}`}>{s}</button>
            ))}
          </div>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic" className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs font-medium outline-none" />
          <div className="flex gap-2">
            <input value={body} onChange={(e) => setBody(e.target.value)} placeholder="Your point..." className="flex-1 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"><Send className="w-3.5 h-3.5" /></button>
          </div>
        </form>
      )}
      <div className="space-y-2.5">
        {debates.map((d) => (
          <div key={d.id} className="glass-tile rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] shrink-0">{d.stance}</span>
                <span className="font-semibold text-[#0A0A0A] truncate">{d.topic}</span>
              </div>
              <span className="text-[11px] text-slate-400 shrink-0">{d.author}</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{d.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PodLeaderboardTab({ members }: { members: PodMember[] }) {
  const ranked = [...members].sort((a, b) => b.score - a.score);
  return (
    <div className="space-y-2.5">
      {ranked.length === 0 ? (
        <div className="glass-tile rounded-2xl p-6 text-xs text-slate-500">No builders in this pod yet.</div>
      ) : (
        ranked.map((m, idx) => (
          <div key={m.email} className="glass-tile rounded-2xl px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="font-display text-lg font-bold text-[#2563EB] w-5">0{idx + 1}</span>
              <div>
                <p className="text-sm font-semibold text-[#0A0A0A]">{m.name}</p>
                <p className="text-xs text-slate-500">{m.domain} • {m.appends} entries</p>
              </div>
            </div>
            <span className="font-display text-2xl font-bold text-[#0A0A0A]">{m.score}</span>
          </div>
        ))
      )}
    </div>
  );
}
