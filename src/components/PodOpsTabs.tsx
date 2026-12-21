"use client";
import { useState } from "react";
import { Plus, CheckCircle2 } from "lucide-react";
import { MeetingLog, QaBugItem } from "@/lib/podStore";

export function PodMeetingsTab({ meetings, userName, onUpdate }: {
  meetings: MeetingLog[]; userName: string; onUpdate: (next: MeetingLog[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [summary, setSummary] = useState("");
  const [actionItems, setActionItems] = useState("");

  const addMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;
    onUpdate([{ id: String(Date.now()), date: date.trim() || "Today", summary: summary.trim(), actionItems: actionItems.trim() || "None", author: userName }, ...meetings]);
    setDate(""); setSummary(""); setActionItems(""); setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{meetings.length} sync logs</p>
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> {open ? "Close" : "Log Sync"}
        </button>
      </div>
      {open && (
        <form onSubmit={addMeeting} className="liquid-glass rounded-2xl p-5 space-y-2.5">
          <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="Date (e.g., 24 Dec 2026)" className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <input value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Key decisions discussed..." className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <div className="flex gap-2">
            <input value={actionItems} onChange={(e) => setActionItems(e.target.value)} placeholder="Action items & owners..." className="flex-1 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer">Save</button>
          </div>
        </form>
      )}
      <div className="space-y-2.5">
        {meetings.map((m) => (
          <div key={m.id} className="glass-tile rounded-2xl p-5 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-[#2563EB]">{m.date}</span>
              <span className="text-[11px] text-slate-400">Logged by {m.author}</span>
            </div>
            <p className="text-sm font-medium text-[#0A0A0A]">{m.summary}</p>
            <p className="text-xs text-slate-600">Next: {m.actionItems}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export function PodQaTab({ items, userName, onUpdate }: {
  items: QaBugItem[]; userName: string; onUpdate: (next: QaBugItem[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<"BUG" | "QUESTION">("BUG");
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [replyDraft, setReplyDraft] = useState<Record<string, string>>({});

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onUpdate([{ id: String(Date.now()), kind, title: title.trim(), detail: detail.trim(), author: userName, resolved: false }, ...items]);
    setTitle(""); setDetail(""); setOpen(false);
  };

  const resolveItem = (id: string) => {
    const ans = replyDraft[id]?.trim();
    if (!ans) return;
    onUpdate(items.map((it) => it.id === id ? { ...it, resolved: true, answer: `${ans} — ${userName}` } : it));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{items.filter((i) => !i.resolved).length} open items</p>
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> {open ? "Close" : "Log Bug / Q&A"}
        </button>
      </div>
      {open && (
        <form onSubmit={addItem} className="liquid-glass rounded-2xl p-5 space-y-2.5">
          <div className="flex gap-1.5">
            {(["BUG", "QUESTION"] as const).map((k) => (
              <button key={k} type="button" onClick={() => setKind(k)} className={`text-[10px] font-semibold px-3 py-1 rounded-lg cursor-pointer ${kind === k ? "bg-[#2563EB] text-white" : "bg-white/80 text-slate-600"}`}>{k}</button>
            ))}
          </div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Issue or question title" className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
          <div className="flex gap-2">
            <input value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="Context, error log, or constraints..." className="flex-1 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#0A0A0A] text-white text-xs font-semibold cursor-pointer">Post</button>
          </div>
        </form>
      )}
      <div className="space-y-2.5">
        {items.map((it) => (
          <div key={it.id} className="glass-tile rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${it.kind === "BUG" ? "bg-amber-500/15 text-amber-700" : "bg-[#2563EB]/10 text-[#2563EB]"}`}>{it.kind}</span>
                <span className="font-semibold text-[#0A0A0A]">{it.title}</span>
              </div>
              <span className="text-[11px] text-slate-400">{it.author}</span>
            </div>
            {it.detail && <p className="text-xs text-slate-600">{it.detail}</p>}
            {it.resolved ? (
              <p className="text-xs text-emerald-700 flex items-center gap-1.5 pt-1"><CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> {it.answer}</p>
            ) : (
              <div className="flex gap-2 pt-1">
                <input value={replyDraft[it.id] || ""} onChange={(e) => setReplyDraft({ ...replyDraft, [it.id]: e.target.value })} placeholder="Post fix or answer..." className="flex-1 rounded-xl bg-white/85 border border-white px-3 py-1.5 text-xs outline-none" />
                <button onClick={() => resolveItem(it.id)} className="px-3.5 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer">Resolve</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
