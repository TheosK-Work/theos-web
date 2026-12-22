"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Plus, Pencil, AlertTriangle, Search } from "lucide-react";
import { Pod, PodStage } from "@/lib/podStore";
import { UserAccount } from "./AuthPortal";
import { PodDebateTab, PodLeaderboardTab } from "./PodRoomTabs";
import { PodRfcTab, PodBoardTab } from "./PodRfcAndBoard";
import { PodAsyncTab, PodSearchModal } from "./PodAsyncAndSearch";

type PodTab = "overview" | "rfcs" | "board" | "entries" | "async" | "debate" | "leaderboard";
const STAGES: PodStage[] = ["IDEATION", "RESEARCH", "PROTOTYPING", "SHIPPED"];

export function PodRoom({ pod, user, onUpdatePod, onBack }: {
  pod: Pod; user: UserAccount; onUpdatePod: (updated: Pod) => void; onBack: () => void;
}) {
  const [tab, setTab] = useState<PodTab>("overview");
  const [searchOpen, setSearchOpen] = useState(false);
  const [editingAbout, setEditingAbout] = useState(false);
  const [aboutDraft, setAboutDraft] = useState(pod.about);
  const [showResForm, setShowResForm] = useState(false);
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [resTitle, setResTitle] = useState("");
  const [resUrl, setResUrl] = useState("");
  const [entryTitle, setEntryTitle] = useState("");
  const [entryNotes, setEntryNotes] = useState("");
  const [entryLink, setEntryLink] = useState("");
  const [isBlocker, setIsBlocker] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isLead = user.role === "lead";
  const currentStage = pod.stage || "RESEARCH";
  const me = pod.members.find((m) => m.email === user.email);

  const cycleStage = () => {
    if (!isLead) return;
    const stage = STAGES[(STAGES.indexOf(currentStage) + 1) % STAGES.length];
    onUpdatePod({ ...pod, stage, audit: [`${user.name} moved pod stage to ${stage}`, ...(pod.audit || [])] });
  };

  const saveAbout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aboutDraft.trim()) return;
    onUpdatePod({ ...pod, about: aboutDraft.trim(), audit: [`${user.name} updated About spec`, ...(pod.audit || [])] });
    setEditingAbout(false);
  };

  const addResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle.trim() || !resUrl.trim()) return;
    onUpdatePod({ ...pod, resources: [...pod.resources, { id: String(Date.now()), title: resTitle.trim(), url: resUrl.trim(), type: "Link" }] });
    setResTitle(""); setResUrl(""); setShowResForm(false);
  };
  const appendResearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entryTitle.trim() || !entryNotes.trim()) return;
    const newEntry = { id: String(Date.now()), author: user.name, authorEmail: user.email, domain: user.domain, title: entryTitle.trim(), notes: entryNotes.trim(), link: entryLink.trim(), time: "Just now", isBlocker };
    onUpdatePod({
      ...pod,
      entries: [newEntry, ...pod.entries],
      members: pod.members.map((m) => m.email === user.email ? { ...m, appends: m.appends + 1 } : m),
      audit: [`${user.name} logged research: ${newEntry.title}`, ...(pod.audit || [])],
    });
    setEntryTitle(""); setEntryNotes(""); setEntryLink(""); setIsBlocker(false); setShowEntryForm(false);
  };

  const scoreEntry = (entryId: string, authorEmail: string, pts: number) => {
    onUpdatePod({
      ...pod,
      entries: pod.entries.map((e) => e.id === entryId ? { ...e, scoreAwarded: pts } : e),
      members: pod.members.map((m) => m.email === authorEmail ? { ...m, score: m.score + pts } : m),
    });
  };

  const tabs: { id: PodTab; label: string }[] = [
    { id: "overview", label: "About" },
    { id: "rfcs", label: "RFC & ADRs" },
    { id: "board", label: "Board" },
    { id: "entries", label: "Research" },
    { id: "async", label: "Async" },
    { id: "debate", label: "Debate" },
    { id: "leaderboard", label: "Leaderboard" },
  ];

  return (
    <section className="mx-auto max-w-3xl px-4 pt-10 pb-24 space-y-6">
      {searchOpen && <PodSearchModal pod={pod} onClose={() => setSearchOpen(false)} />}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0A0A0A] cursor-pointer"><ArrowLeft className="w-3.5 h-3.5" /> Workspace</button>
        <div className="flex items-center gap-2">
          <button onClick={() => setSearchOpen(true)} className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold px-3 py-1 rounded-full bg-white/85 border border-white text-slate-700 hover:border-[#2563EB] cursor-pointer">
            <Search className="w-3 h-3 text-[#2563EB]" /> Ctrl+K
          </button>
          <button onClick={cycleStage} className={`font-mono text-[10px] font-bold px-3 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] ${isLead ? "cursor-pointer" : ""}`}>{currentStage}</button>
          <span className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-white/80 border border-white text-slate-700">{pod.key}</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium text-slate-500">{pod.domains} • Lead: {pod.leadName}</p>
          <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0A0A0A] mt-0.5">{pod.title}</h1>
        </div>
        <div className="inline-flex items-center bg-white/65 backdrop-blur-md p-1 rounded-full border border-white max-w-full overflow-x-auto no-scrollbar">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${tab === t.id ? "bg-[#0A0A0A] text-white" : "text-slate-600 hover:text-[#0A0A0A]"}`}>{t.label}</button>
          ))}
        </div>
      </div>
      {tab === "overview" && (
        <div className="space-y-4">
          <div className="liquid-glass rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">About</h2>
              {isLead && (
                <button onClick={() => { setAboutDraft(pod.about); setEditingAbout(!editingAbout); }} className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer">
                  <Pencil className="w-3 h-3" /> {editingAbout ? "Cancel" : "Edit"}
                </button>
              )}
            </div>
            {!editingAbout ? <p className="text-sm text-slate-800 leading-relaxed">{pod.about}</p> : (
              <form onSubmit={saveAbout} className="space-y-2.5">
                <textarea rows={3} value={aboutDraft} onChange={(e) => setAboutDraft(e.target.value)} className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2.5 text-sm text-slate-800 outline-none" />
                <div className="flex justify-end"><button type="submit" className="px-4 py-1.5 rounded-xl bg-[#0A0A0A] text-white text-xs font-semibold cursor-pointer">Save</button></div>
              </form>
            )}
          </div>
          <div className="liquid-glass rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Resources</h2>
              <button onClick={() => setShowResForm(!showResForm)} className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"><Plus className="w-3.5 h-3.5" /> {showResForm ? "Cancel" : "Add Link"}</button>
            </div>
            {showResForm && (
              <form onSubmit={addResource} className="grid sm:grid-cols-5 gap-2">
                <input value={resTitle} onChange={(e) => setResTitle(e.target.value)} placeholder="Title" className="sm:col-span-2 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
                <input value={resUrl} onChange={(e) => setResUrl(e.target.value)} placeholder="https://..." className="sm:col-span-2 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
                <button type="submit" className="rounded-xl bg-[#0A0A0A] text-white text-xs font-semibold py-2 cursor-pointer">Save</button>
              </form>
            )}
            <div className="grid sm:grid-cols-2 gap-2.5">
              {pod.resources.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="glass-tile rounded-xl px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0A0A0A] truncate">{r.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
      {tab === "rfcs" && <PodRfcTab rfcs={pod.rfcs || []} userName={user.name} isLead={isLead} onUpdate={(rfcs, msg) => onUpdatePod({ ...pod, rfcs, audit: [msg, ...(pod.audit || [])] })} />}
      {tab === "board" && <PodBoardTab tasks={pod.tasks || []} userName={user.name} onUpdate={(tasks, msg) => onUpdatePod({ ...pod, tasks, audit: [msg, ...(pod.audit || [])] })} />}
      {tab === "async" && <PodAsyncTab logs={pod.asyncLogs || []} userName={user.name} focus={me?.focus || "Available for Pairing"} onFocusChange={(focus) => onUpdatePod({ ...pod, members: pod.members.map((m) => m.email === user.email ? { ...m, focus } : m) })} onAdd={(item) => onUpdatePod({ ...pod, asyncLogs: [item, ...(pod.asyncLogs || [])] })} />}
      {tab === "entries" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">{pod.entries.length} logged entries</p>
            <button onClick={() => setShowEntryForm(!showEntryForm)} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer"><Plus className="w-3.5 h-3.5" /> {showEntryForm ? "Close" : "New Entry"}</button>
          </div>
          {showEntryForm && (
            <form onSubmit={appendResearch} className="liquid-glass rounded-2xl p-5 space-y-3">
              <input value={entryTitle} onChange={(e) => setEntryTitle(e.target.value)} placeholder="Entry title" className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-sm outline-none" />
              <textarea rows={2} value={entryNotes} onChange={(e) => setEntryNotes(e.target.value)} placeholder="Key findings or summary..." className="w-full rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
              <div className="flex flex-wrap items-center gap-2">
                <input value={entryLink} onChange={(e) => setEntryLink(e.target.value)} placeholder="Proof link (optional)" className="flex-1 rounded-xl bg-white/85 border border-white px-3.5 py-2 text-xs outline-none" />
                <button type="button" onClick={() => setIsBlocker(!isBlocker)} className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer ${isBlocker ? "bg-amber-600 text-white" : "bg-white/80 text-slate-600"}`}>Flag Blocker</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer">Post</button>
              </div>
            </form>
          )}
          <div className="space-y-2.5">
            {pod.entries.map((en) => (
              <div key={en.id} className="glass-tile rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {en.isBlocker && <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />}
                    <h3 className="font-semibold text-sm text-[#0A0A0A]">{en.title}</h3>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">{en.author} • {en.time}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{en.notes}</p>
                <div className="flex items-center justify-between pt-1">
                  {en.link ? <a href={en.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline">Artifact <ExternalLink className="w-3 h-3" /></a> : <span />}
                  {en.scoreAwarded !== undefined ? <span className="text-[11px] font-semibold text-emerald-700">+{en.scoreAwarded} pts</span> : isLead ? <button onClick={() => scoreEntry(en.id, en.authorEmail, 10)} className="text-[11px] font-semibold text-[#2563EB] hover:underline cursor-pointer">+ Award 10 pts</button> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === "debate" && <PodDebateTab debates={pod.debates} userName={user.name} onAddDebate={(post) => onUpdatePod({ ...pod, debates: [post, ...pod.debates] })} />}
      {tab === "leaderboard" && <PodLeaderboardTab members={pod.members} />}
    </section>
  );
}
