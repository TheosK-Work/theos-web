"use client";
import { ArrowUpRight } from "lucide-react";
import { AchievementsAndTestimonials } from "./AchievementsAndTestimonials";
import { EngineeringBlueprint } from "./EngineeringOverlay";
import { DomainConvergence } from "./DomainConvergence";

const WHATSAPP_URL = "https://chat.whatsapp.com/HTPDvtsRGt99BaqnbP7V8h";
const SESSION_FORM_URL =
"https://docs.google.com/forms/d/e/1FAIpQLSeJ48QZMcMXlehyyv2qr_efQ03WgyqCoSO9OtB9SnFeVUUU4w/viewform?usp=publish-editor";

export function VisitorView() {
  const protocol = [
    { step: "SPEC // 01", title: "Interview Vetted", desc: "Every member passes a 1-on-1 execution check. Zero lurkers or dead chats." },
    { step: "SPEC // 02", title: "Cross-Domain Pods", desc: "Software, AI/ML, Hardware/IoT, Mechanical & Research students shipping together." },
    { step: "SPEC // 03", title: "Proof-of-Work Backing", desc: "Senior mentorship, resource access, and direct industry recommendations." },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 pt-10 pb-24 space-y-14">
      <div className="liquid-glass rounded-[2.25rem] p-8 md:p-16 relative overflow-hidden">
        <EngineeringBlueprint />

        <div className="relative z-10 max-w-3xl space-y-7">
          <a href={SESSION_FORM_URL} target="_blank" rel="noopener noreferrer"
            className="glass-tile inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold text-[#0A0A0A]">
            <span className="h-2 w-2 rounded-full bg-[#2563EB] animate-pulse" />
            <span>First Knowledge Session • Sun, 27 Dec 2026</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
          </a>

          <h1 className="font-display text-5xl sm:text-7xl md:text-[5.5rem] font-bold uppercase leading-[0.94] tracking-tight text-[#0A0A0A]">
            Stop building <br />
            in <span className="text-[#2563EB]">isolation.</span>
          </h1>

          <p className="max-w-xl text-slate-700 text-base md:text-lg leading-relaxed">
            A 100% free, inter-college engineering network for overlooked builders. Research, architect, and ship real systems with vetted peers.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a href={SESSION_FORM_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] text-white font-semibold text-sm hover:bg-[#1D4ED8] transition shadow-lg shadow-blue-600/20">
              Register for 27 Dec Session <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="glass-tile inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[#0A0A0A] font-semibold text-sm">
              Join the Community <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <DomainConvergence />

      <div className="grid md:grid-cols-3 gap-4">
        {protocol.map((p) => (
          <div key={p.step} className="glass-tile rounded-3xl p-7 space-y-4">
            <div className="flex items-center justify-between font-mono text-[11px] font-semibold tracking-widest text-[#2563EB]">
              <span>{p.step}</span>
              <span className="text-slate-400">+</span>
            </div>
            <h3 className="font-display text-2xl uppercase tracking-tight text-[#0A0A0A]">{p.title}</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      <AchievementsAndTestimonials />

      <footer className="liquid-glass rounded-full px-7 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
        <div className="font-display text-lg font-bold tracking-tight">
          <span className="text-[#0A0A0A]">The</span>
          <span className="text-[#2563EB]">OS</span>
          <span className="text-[#0A0A0A] ml-1">Project</span>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-wider">BUILD_MODE: OPEN • 100% FREE INTER-COLLEGE NETWORK</p>
      </footer>
    </section>
  );
}
