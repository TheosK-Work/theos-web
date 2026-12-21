"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export function GlobalOverlays() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none">
      {/* Top 2px Scroll Telemetry Beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3B66B0] via-[#2563EB] to-sky-400 origin-left"
      />

      {/* Four Viewport Corner Calibration Brackets */}
      <div className="hidden md:block fixed top-4 left-4 w-4 h-4 border-t border-l border-[#0A0A0A]/25" />
      <div className="hidden md:block fixed top-4 right-4 w-4 h-4 border-t border-r border-[#0A0A0A]/25" />
      <div className="hidden md:block fixed bottom-4 left-4 w-4 h-4 border-b border-l border-[#0A0A0A]/25" />
      <div className="hidden md:block fixed bottom-4 right-4 w-4 h-4 border-b border-r border-[#0A0A0A]/25" />

      {/* Mid-Edge Alignment Crosshairs */}
      <span className="hidden lg:block fixed top-1/2 left-4 -translate-y-1/2 font-mono text-[10px] text-[#0A0A0A]/30">+</span>
      <span className="hidden lg:block fixed top-1/2 right-4 -translate-y-1/2 font-mono text-[10px] text-[#0A0A0A]/30">+</span>

      {/* Bottom-Left Subtle System Telemetry Tag */}
      <div className="hidden sm:flex items-center gap-2 fixed bottom-4 left-8 font-mono text-[10px] tracking-widest text-slate-500/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
        <span>THEOS.OS // SYS_READY</span>
      </div>

      {/* Bottom-Right Grid Scale Indicator */}
      <div className="hidden sm:flex items-center gap-2 fixed bottom-4 right-8 font-mono text-[10px] tracking-widest text-slate-500/80">
        <span>GRID: 56PX</span>
        <span>•</span>
        <span>REV 26.12</span>
      </div>
    </div>
  );
}
