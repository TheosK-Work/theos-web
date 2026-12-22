"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, BrainCircuit, Cpu, Cog, FlaskConical } from "lucide-react";

const DOMAINS = [
  { id: "01", name: "Software Systems", sub: "Full-Stack • Cloud", icon: Code2, pos: "md:top-10 md:left-12" },
  { id: "02", name: "AI & Edge ML", sub: "Models • Vision • RAG", icon: BrainCircuit, pos: "md:top-10 md:right-12" },
  { id: "03", name: "Hardware & IoT", sub: "ESP32 • Embedded • PCB", icon: Cpu, pos: "md:bottom-10 md:left-12" },
  { id: "04", name: "Mechanical & CAD", sub: "Kinematics • SolidWorks", icon: Cog, pos: "md:bottom-10 md:right-12" },
  { id: "05", name: "Applied Research", sub: "IEEE • Simulation", icon: FlaskConical, pos: "md:bottom-8 md:left-1/2 md:-translate-x-1/2" },
];

export function DomainConvergence() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lineDraw = useTransform(scrollYProgress, [0.05, 0.65], [0, 1]);
  const nodeOpacity = useTransform(scrollYProgress, [0, 0.25], [0.45, 1]);
  const coreScale = useTransform(scrollYProgress, [0.45, 0.85], [0.94, 1.05]);

  return (
    <div ref={sectionRef} className="relative md:h-[200vh]">
      <div className="md:sticky md:top-24 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#2563EB]">
              CROSS-DOMAIN ARCHITECTURE
            </p>
            <h2 className="font-display text-3xl md:text-5xl uppercase tracking-tight text-[#0A0A0A]">
              How Five Domains <span className="text-[#2563EB]">Connect.</span>
            </h2>
          </div>
          <span className="hidden md:inline font-mono text-[11px] text-slate-500">KEEP SCROLLING TO LINK SYSTEMS ↓</span>
        </div>

        {/* Mobile Stacked Layout (< 768px) */}
        <div className="md:hidden liquid-glass rounded-3xl p-5 space-y-3">
          <div className="rounded-2xl bg-[#0A0A0A] text-white px-5 py-4 border border-blue-400/40 text-center">
            <p className="font-mono text-[9px] tracking-widest text-blue-400 uppercase">UNIFIED BUILD POD</p>
            <p className="font-display text-2xl font-bold tracking-tight mt-0.5">
              The<span className="text-[#3B82F6]">OS</span> Project
            </p>
            <p className="text-[11px] text-slate-300 mt-0.5">1 Repo • 5 Disciplines • Real Output</p>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {DOMAINS.map((d) => {
              const Icon = d.icon;
              return (
                <div key={d.id} className="glass-tile rounded-xl px-4 py-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0A0A0A]">{d.name}</p>
                    <p className="font-mono text-[10px] text-slate-500">{d.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Sticky Circuit Stage (>= 768px) */}
        <div className="hidden md:flex liquid-glass rounded-[2rem] h-[500px] relative overflow-hidden items-center justify-center">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 500" preserveAspectRatio="none">
            <g stroke="rgba(15,23,42,0.08)" strokeWidth="2" fill="none">
              <path d="M 160 95 L 340 95 L 500 250" />
              <path d="M 840 95 L 660 95 L 500 250" />
              <path d="M 160 405 L 340 405 L 500 250" />
              <path d="M 840 405 L 660 405 L 500 250" />
              <path d="M 500 435 L 500 250" />
            </g>
            <g stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" fill="none">
              <motion.path d="M 160 95 L 340 95 L 500 250" style={{ pathLength: lineDraw }} />
              <motion.path d="M 840 95 L 660 95 L 500 250" style={{ pathLength: lineDraw }} />
              <motion.path d="M 160 405 L 340 405 L 500 250" style={{ pathLength: lineDraw }} />
              <motion.path d="M 840 405 L 660 405 L 500 250" style={{ pathLength: lineDraw }} />
              <motion.path d="M 500 435 L 500 250" style={{ pathLength: lineDraw }} />
            </g>
          </svg>

          <motion.div
            style={{ scale: coreScale }}
            className="relative z-20 rounded-2xl bg-[#0A0A0A] text-white px-7 py-5 border border-blue-400/40 text-center shadow-xl shadow-blue-600/20"
          >
            <p className="font-mono text-[10px] tracking-widest text-blue-400 uppercase">UNIFIED BUILD POD</p>
            <p className="font-display text-3xl font-bold tracking-tight mt-0.5">
              The<span className="text-[#3B82F6]">OS</span> Project
            </p>
            <p className="text-[11px] text-slate-300 mt-1">1 Repo • 5 Disciplines • Real Output</p>
          </motion.div>

          {DOMAINS.map((d) => {
            const Icon = d.icon;
            return (
              <motion.div
                key={d.id}
                style={{ opacity: nodeOpacity }}
                className={`absolute ${d.pos} z-10 glass-tile rounded-2xl px-4 py-3 flex items-center gap-3 max-w-[230px]`}
              >
                <div className="w-8 h-8 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0A0A0A] leading-tight">{d.name}</p>
                  <p className="font-mono text-[10px] text-slate-500 mt-0.5">{d.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
