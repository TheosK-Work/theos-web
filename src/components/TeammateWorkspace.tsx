"use client";
import { useState } from "react";
import { KeyRound, ArrowRight, FolderOpen } from "lucide-react";
import { UserAccount } from "./AuthPortal";
import { Pod } from "@/lib/podStore";
import { PodRoom } from "./PodRoom";

export function TeammateWorkspace({
  user,
  pods,
  onUpdatePod,
}: {
  user: UserAccount;
  pods: Pod[];
  onUpdatePod: (updated: Pod) => void;
}) {
  const [inviteKey, setInviteKey] = useState("");
  const [error, setError] = useState("");
  const [activePodId, setActivePodId] = useState<string | null>(null);

  const myPods = pods.filter((p) => p.members.some((m) => m.email === user.email));
  const activePod = pods.find((p) => p.id === activePodId);

  if (activePod) {
    return (
      <PodRoom
        pod={activePod}
        user={user}
        onUpdatePod={onUpdatePod}
        onBack={() => setActivePodId(null)}
      />
    );
  }

  const handleJoinPod = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const code = inviteKey.trim().toUpperCase();
    const target = pods.find((p) => p.key.toUpperCase() === code);
    if (!target) {
      setError("Invalid Pod Key. Check the key mailed after your interview.");
      return;
    }
    const alreadyIn = target.members.some((m) => m.email === user.email);
    if (!alreadyIn) {
      onUpdatePod({
        ...target,
        members: [
          ...target.members,
          { name: user.name, email: user.email, domain: user.domain, score: 50, appends: 0 },
        ],
      });
    }
    setInviteKey("");
    setActivePodId(target.id);
  };

  return (
    <section className="mx-auto max-w-3xl px-4 pt-12 pb-24 space-y-8">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB]">
          {user.domain} • {user.college}
        </p>
        <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight text-[#0A0A0A] mt-1">
          {user.name}
        </h1>
      </div>

      {/* Enter Special Pod Key Card */}
      <form onSubmit={handleJoinPod} className="liquid-glass rounded-3xl p-7 space-y-4">
        <div className="flex items-center gap-2 text-[#2563EB] font-mono text-xs font-semibold uppercase tracking-wider">
          <KeyRound className="w-4 h-4" /> Unlock Vetted Pod
        </div>
        <p className="text-sm text-slate-600">
          Enter the special Pod Key mailed to you after clearing your interview to enter your project workspace.
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            value={inviteKey}
            onChange={(e) => setInviteKey(e.target.value)}
            placeholder="Enter Pod Key (e.g., THEOS-8421)"
            className="flex-1 rounded-full bg-white/85 border border-white px-5 py-3 font-mono text-sm uppercase outline-none focus:border-[#2563EB]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition cursor-pointer"
          >
            Enter Pod <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
      </form>

      {/* Joined Pods List */}
      <div className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
          YOUR ACTIVE PODS ({myPods.length})
        </p>
        {myPods.length === 0 ? (
          <div className="glass-tile rounded-2xl p-6 text-xs text-slate-500">
            No pods joined yet. Enter a Pod Key above (you can test with <span className="font-mono font-bold text-[#2563EB]">THEOS-8421</span>).
          </div>
        ) : (
          myPods.map((pod) => (
            <div key={pod.id} className="glass-tile rounded-3xl p-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] text-[#2563EB]">{pod.key} • Lead: {pod.leadName}</p>
                <h3 className="font-display text-2xl uppercase text-[#0A0A0A]">{pod.title}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{pod.domains}</p>
              </div>
              <button
                onClick={() => setActivePodId(pod.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer shrink-0"
              >
                <FolderOpen className="w-3.5 h-3.5" /> Open Pod
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
