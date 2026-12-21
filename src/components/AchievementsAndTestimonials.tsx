export function AchievementsAndTestimonials() {
  const metrics = [
    { num: "100%", title: "Free Forever", note: "Zero fees. Backed by builders." },
    { num: "12+", title: "Campuses", note: "Inter-college engineering pods." },
    { num: "05", title: "Domains", note: "Software, AI, IoT, Mech, R&D." },
    { num: "1:1", title: "Vetted Entry", note: "No passive group chats." },
  ];

  const notes = [
    {
      text: "Having an AI and backend teammate turn my bare ESP32 prototype into a working system changed how I build.",
      who: "Aarav K.",
      tag: "Embedded & IoT • 2nd Year",
    },
    {
      text: "Zero noise. Every person in the pod pushes commits, defends architecture choices, and ships on schedule.",
      who: "Sneha R.",
      tag: "ML Systems Lead • 3rd Year",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.title} className="glass-tile rounded-3xl p-6 flex flex-col justify-between min-h-[150px]">
            <span className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A]">
              {m.num}
            </span>
            <div className="pt-4">
              <p className="text-sm font-semibold text-[#0A0A0A]">{m.title}</p>
              <p className="text-xs text-slate-600 mt-0.5">{m.note}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {notes.map((n) => (
          <div key={n.who} className="glass-tile rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
            <p className="text-base md:text-lg font-medium text-[#0A0A0A] leading-relaxed tracking-tight">
              “{n.text}”
            </p>
            <div className="flex items-center justify-between pt-3 border-t border-slate-900/10 text-xs">
              <span className="font-bold text-[#0A0A0A]">{n.who}</span>
              <span className="font-mono font-semibold text-[#2563EB]">{n.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
