"use client";
import { useState } from "react";
import { Send, CheckCircle2, Sparkles } from "lucide-react";

const OPEN_PODS = [
  {
    id: "pod-1",
    title: "ESP32 Edge AI Voice Node",
    domains: ["Hardware & IoT", "AI & Edge ML"],
    lead: "Aradhya",
    slots: "2 slots open",
    summary: "On-device wake-word detection and low-latency audio streaming on ESP32-S3.",
  },
  {
    id: "pod-2",
    title: "Autonomous Campus Rover",
    domains: ["Mechanical & CAD", "Software Systems", "AI & Edge ML"],
    lead: "Rudra",
    slots: "1 slot open",
    summary: "ROS2 navigation stack, LiDAR obstacle avoidance, and aluminum chassis.",
  },
  {
    id: "pod-3",
    title: "Open Research Synthesis Engine",
    domains: ["Applied Research", "Software Systems"],
    lead: "Sneha R.",
    slots: "3 slots open",
    summary: "Automated extraction of open engineering bottlenecks from IEEE & arXiv preprints.",
  },
];

export function OpenPodsTab({ userDomain }: { userDomain: string }) {
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [pitch, setPitch] = useState<Record<string, string>>({});

  return (
    <div className="space-y-3">
      {OPEN_PODS.map((pod) => {
        const isMatch = pod.domains.includes(userDomain);
        const isApplied = applied[pod.id];
        return (
          <div key={pod.id} className="glass-tile rounded-3xl p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h3 className="font-display text-xl uppercase text-[#0A0A0A]">{pod.title}</h3>
                {isMatch && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#2563EB]/10 text-[#2563EB]">
                    <Sparkles className="w-2.5 h-2.5" /> Match
                  </span>
                )}
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                Lead: {pod.lead} • {pod.slots}
              </span>
            </div>

            <p className="text-sm text-slate-600">{pod.summary}</p>

            <div className="flex flex-wrap gap-1.5">
              {pod.domains.map((d) => (
                <span key={d} className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/80 text-slate-700">
                  {d}
                </span>
              ))}
            </div>

            {!isApplied ? (
              <div className="flex gap-2 pt-1">
                <input
                  value={pitch[pod.id] || ""}
                  onChange={(e) => setPitch({ ...pitch, [pod.id]: e.target.value })}
                  placeholder="1-line GitHub or proof-of-skill..."
                  className="flex-1 rounded-full bg-white/85 border border-white px-4 py-2 text-xs outline-none focus:border-[#2563EB]"
                />
                <button
                  onClick={() => setApplied((p) => ({ ...p, [pod.id]: true }))}
                  className="px-5 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer"
                >
                  Apply
                </button>
              </div>
            ) : (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" /> Application sent
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ThreadsTab({ userName }: { userName: string }) {
  const [activePod, setActivePod] = useState(OPEN_PODS[0].title);
  const [reply, setReply] = useState("");
  const [threads, setThreads] = useState([
    { pod: "ESP32 Edge AI Voice Node", author: "Aradhya", text: "Pin GPIO 4 & 5 for I2S mic clock—DMA drops vanish at 16kHz.", time: "1h ago" },
    { pod: "Autonomous Campus Rover", author: "Rudra", text: "Uploaded updated motor mount STEP file. Need clearance check.", time: "3h ago" },
  ]);

  const postReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setThreads([{ pod: activePod, author: userName, text: reply.trim(), time: "Just now" }, ...threads]);
    setReply("");
  };

  return (
    <div className="liquid-glass rounded-3xl p-6 md:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl uppercase text-[#0A0A0A]">Pod Channel</h3>
        <select
          value={activePod}
          onChange={(e) => setActivePod(e.target.value)}
          className="rounded-full bg-white/85 border border-white px-4 py-1.5 text-xs font-semibold text-[#0A0A0A] outline-none"
        >
          {OPEN_PODS.map((p) => (
            <option key={p.id}>{p.title}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2.5">
        {threads.filter((t) => t.pod === activePod).map((t, i) => (
          <div key={i} className="rounded-2xl bg-white/70 border border-white p-4 space-y-1">
            <div className="flex justify-between font-mono text-[10px]">
              <span className="font-bold text-[#2563EB]">{t.author}</span>
              <span className="text-slate-400">{t.time}</span>
            </div>
            <p className="text-sm text-slate-800">{t.text}</p>
          </div>
        ))}
      </div>

      <form onSubmit={postReply} className="flex gap-2">
        <input
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Write a concise update or question..."
          className="flex-1 rounded-full bg-white/85 border border-white px-4 py-2.5 text-xs outline-none focus:border-[#2563EB]"
        />
        <button type="submit" className="p-2.5 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition cursor-pointer">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
