"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, BrainCircuit, Cpu, Cog, FlaskConical } from "lucide-react";

const DOMAINS = [
  { id: "01", name: "Software Systems", sub: "Full-Stack • Distributed • Cloud", icon: Code2, pos: "top-6 left-6 md:top-10 md:left-12" },
  { id: "02", name: "AI & Edge ML", sub: "Models • Computer Vision • RAG", icon: BrainCircuit, pos: "top-6 right-6 md:top-10 md:right-12" },
  { id: "03", name: "Hardware & IoT", sub: "ESP32 • Embedded C • Custom PCBs", icon: Cpu, pos: "bottom-6 left-6 md:bottom-10 md:left-12" },
  { id: "04", name: "Mechanical & CAD", sub: "Kinematics • SolidWorks • Prototyping", icon: Cog, pos: "bottom-6 right-6 md:bottom-10 md:right-12" },
  { id: "05", name: "Applied Research", sub: "IEEE Papers • Simulation • Data", icon: FlaskConical, pos: "bottom-6 left-1/2 -translate-x-1/2 md:bottom-8" },
];

export function DomainConvergence() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lineDraw = useTransform(scrollYProgress, [0.05, 0.65], [0, 1]);
  const nodeOpacity = useTransform(scrollYProgress, [0, 0.25], [0.35, 1]);
  const coreScale = useTransform(scrollYProgress, [0.45, 0.85], [0.92, 1.06]);
  const coreGlow = useTransform(scrollYProgress, [0.5, 0.85], ["0px 0px 0px rgba(37,99,235,0)", "0px 24px 60px rgba(37,99,235,0.35)"]);

  return (
    <div ref={sectionRef} className="relative h-[200vh]">
      <div className="sticky top-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#2563EB]">
              CROSS-DOMAIN ARCHITECTURE
            </p>
            <h2 className="font-display text-3xl md:text-5xl uppercase tracking-tight text-[#0A0A0A]">
              How Five Domains <span className="text-[#2563EB]">Connect.</span>
            </h2>
          </div>
          <span className="font-mono text-[11px] text-slate-500">KEEP SCROLLING TO LINK SYSTEMS ↓</span>
        </div>

        <div className="liquid-glass rounded-[2rem] h-[460px] md:h-[500px] relative overflow-hidden flex items-center justify-center">
          {/* GPU-Accelerated SVG Connection Traces */}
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

          {/* Central Unified Hub */}
          <motion.div
            style={{ scale: coreScale, boxShadow: coreGlow }}
            className="relative z-20 rounded-2xl bg-[#0A0A0A] text-white px-7 py-5 border border-blue-400/40 text-center"
          >
            <p className="font-mono text-[10px] tracking-widest text-blue-400 uppercase">UNIFIED BUILD POD</p>
            <p className="font-display text-3xl font-bold tracking-tight mt-0.5">
              The<span className="text-[#3B82F6]">OS</span> Project
            </p>
            <p className="text-[11px] text-slate-300 mt-1">1 Repo • 5 Disciplines • Real Output</p>
          </motion.div>

          {/* 5 Engineering Discipline Cards */}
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
