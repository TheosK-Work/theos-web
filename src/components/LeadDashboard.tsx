"use client";
import { useState } from "react";
import { Copy, Check, Plus, FolderOpen, Award } from "lucide-react";
import { Pod, generatePodKey } from "@/lib/podStore";
import { UserAccount } from "./AuthPortal";
import { PodRoom } from "./PodRoom";

export function LeadDashboard({
  user,
  pods,
  onCreatePod,
  onUpdatePod,
}: {
  user: UserAccount;
  pods: Pod[];
  onCreatePod: (pod: Pod) => void;
  onUpdatePod: (updated: Pod) => void;
}) {
  const [tab, setTab] = useState<"pods" | "create" | "score">("pods");
  const [activePodId, setActivePodId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState("");

  const [title, setTitle] = useState("");
  const [domains, setDomains] = useState("");
  const [about, setAbout] = useState("");
  const [resTitle, setResTitle] = useState("");
  const [resUrl, setResUrl] = useState("");

  const [selectedPodId, setSelectedPodId] = useState(pods[0]?.id || "");
  const [scoreInput, setScoreInput] = useState<Record<string, number>>({});

  const activePod = pods.find((p) => p.id === activePodId);
  if (activePod) {
    return <PodRoom pod={activePod} user={user} onUpdatePod={onUpdatePod} onBack={() => setActivePodId(null)} />;
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !about.trim()) return;
    const newPod: Pod = {
      id: `pod-${Date.now()}`,
      key: generatePodKey(),
      title: title.trim(),
      domains: domains.trim() || "Cross-Domain Engineering",
      leadName: user.name,
      about: about.trim(),
      milestones: [], resources: resTitle.trim() && resUrl.trim() ? [{ id: "r1", title: resTitle.trim(), url: resUrl.trim(), type: "Primary" }] : [],
      entries: [],
      debates: [],
      members: [],
    };
    onCreatePod(newPod);
    setTitle("");
    setDomains("");
    setAbout("");
    setResTitle("");
    setResUrl("");
    setTab("pods");
  };

  const copyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  const scoringPod = pods.find((p) => p.id === selectedPodId) || pods[0];

  const awardScore = (memberEmail: string, delta: number) => {
    if (!scoringPod) return;
    const updatedMembers = scoringPod.members.map((m) =>
      m.email === memberEmail ? { ...m, score: Math.max(0, m.score + delta) } : m
    );
    onUpdatePod({ ...scoringPod, members: updatedMembers });
  };

  return (
    <section className="mx-auto max-w-3xl px-4 pt-12 pb-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB]">TEAM LEAD • {user.college}</p>
          <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight text-[#0A0A0A] mt-1">{user.name}</h1>
        </div>
        <div className="inline-flex bg-white/65 backdrop-blur-md p-1 rounded-full border border-white self-start">
          {(["pods", "create", "score"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition cursor-pointer ${
                tab === t ? "bg-[#0A0A0A] text-white" : "text-slate-600 hover:text-[#0A0A0A]"
              }`}>
              {t === "pods" ? "My Pods" : t === "create" ? "+ New Pod" : "Score Builders"}
            </button>
          ))}
        </div>
      </div>

      {tab === "pods" && (
        <div className="space-y-3">
          {pods.map((pod) => (
            <div key={pod.id} className="glass-tile rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-3 py-0.5 rounded-full bg-[#2563EB]/12 text-[#2563EB]">
                    {pod.key}
                  </span>
                  <button onClick={() => copyKey(pod.key)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-600 hover:text-[#0A0A0A] cursor-pointer">
                    {copiedKey === pod.key ? <><Check className="w-3 h-3 text-emerald-600" /> Copied</> : <><Copy className="w-3 h-3" /> Copy Key</>}
                  </button>
                </div>
                <h3 className="font-display text-2xl uppercase text-[#0A0A0A]">{pod.title}</h3>
                <p className="text-xs text-slate-500">{pod.domains} • {pod.members.length} Builders • {pod.entries.length} Appends</p>
              </div>
              <button onClick={() => setActivePodId(pod.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer shrink-0">
                <FolderOpen className="w-3.5 h-3.5" /> Manage Pod
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "create" && (
        <form onSubmit={handleCreate} className="liquid-glass rounded-3xl p-7 space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#2563EB]">LAUNCH POD & GENERATE KEY</p>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Pod Title (e.g., Autonomous Campus Rover)"
            className="w-full rounded-xl bg-white/85 border border-white px-4 py-2.5 text-sm outline-none" />
          <input value={domains} onChange={(e) => setDomains(e.target.value)} placeholder="Domains (e.g., Mechanical • Embedded • AI)"
            className="w-full rounded-xl bg-white/85 border border-white px-4 py-2.5 text-xs outline-none" />
          <textarea rows={3} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Project About & Problem Statement..."
            className="w-full rounded-xl bg-white/85 border border-white px-4 py-2.5 text-xs outline-none" />
          <div className="grid sm:grid-cols-2 gap-2">
            <input value={resTitle} onChange={(e) => setResTitle(e.target.value)} placeholder="Initial Resource Title (optional)"
              className="rounded-xl bg-white/85 border border-white px-4 py-2 text-xs outline-none" />
            <input value={resUrl} onChange={(e) => setResUrl(e.target.value)} placeholder="Resource URL (optional)"
              className="rounded-xl bg-white/85 border border-white px-4 py-2 text-xs outline-none" />
          </div>
          <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] text-white text-xs font-semibold cursor-pointer">
            <Plus className="w-4 h-4" /> Create Pod & Generate Key
          </button>
        </form>
      )}

      {tab === "score" && scoringPod && (
        <div className="liquid-glass rounded-3xl p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#2563EB]" />
              <h3 className="font-display text-2xl uppercase">Score Builder Appends</h3>
            </div>
            <select value={scoringPod.id} onChange={(e) => setSelectedPodId(e.target.value)}
              className="rounded-full bg-white/85 border border-white px-4 py-1.5 text-xs font-semibold outline-none">
              {pods.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
          </div>

          {scoringPod.members.length === 0 ? (
            <p className="text-xs text-slate-500">Share Pod Key <span className="font-mono font-bold text-[#2563EB]">{scoringPod.key}</span> with builders so they appear here.</p>
          ) : (
            <div className="space-y-3">
              {scoringPod.members.map((m) => (
                <div key={m.email} className="glass-tile rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#0A0A0A]">{m.name} <span className="font-mono text-[10px] text-[#2563EB]">({m.score} pts)</span></p>
                    <p className="font-mono text-[10px] text-slate-500">{m.domain} • {m.appends} Research Appends</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="number" placeholder="+10" value={scoreInput[m.email] ?? 10}
                      onChange={(e) => setScoreInput({ ...scoreInput, [m.email]: Number(e.target.value) })}
                      className="w-16 rounded-full bg-white/90 border border-white px-3 py-1.5 font-mono text-xs text-center outline-none" />
                    <button onClick={() => awardScore(m.email, scoreInput[m.email] ?? 10)}
                      className="px-4 py-1.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold cursor-pointer">
                      Award Points
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
