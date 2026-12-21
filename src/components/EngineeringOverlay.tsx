export function EngineeringBlueprint() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Inner Card Registration Marks */}
      <span className="absolute top-4 left-5 font-mono text-[10px] text-[#0A0A0A]/35">+</span>
      <span className="absolute top-4 right-5 font-mono text-[10px] text-[#0A0A0A]/35">+</span>
      <span className="absolute bottom-4 left-5 font-mono text-[10px] text-[#0A0A0A]/35">+</span>
      <span className="absolute bottom-4 right-5 font-mono text-[10px] text-[#0A0A0A]/35">+</span>

      {/* Top-Right Spec Tag */}
      <div className="hidden sm:flex items-center gap-2 absolute top-5 right-10 font-mono text-[10px] uppercase tracking-widest text-slate-500/80">
        <span>INTER-COLLEGE // BUILD_NET</span>
      </div>

      {/* Precision Isometric & Circuit Overlay */}
      <svg
        className="absolute -right-10 -bottom-10 w-[360px] h-[360px] text-[#2563EB]/[0.15]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="240" cy="240" r="145" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="240" cy="240" r="95" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="240" cy="240" r="42" stroke="currentColor" strokeWidth="1" />
        <path d="M240 50V390M50 240H390" stroke="currentColor" strokeWidth="0.8" />
        <path d="M100 135H170L200 165H285" stroke="currentColor" strokeWidth="1.4" />
        <path d="M85 295H160L190 265H315" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="100" cy="135" r="3.5" fill="currentColor" />
        <circle cx="285" cy="165" r="3.5" fill="currentColor" />
        <circle cx="85" cy="295" r="3.5" fill="currentColor" />
        <circle cx="315" cy="265" r="3.5" fill="currentColor" />
        <rect x="219" y="219" width="42" height="42" rx="6" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </div>
  );
}
