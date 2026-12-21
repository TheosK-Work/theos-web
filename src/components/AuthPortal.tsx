"use client";
import { useState } from "react";
import { ArrowRight, ShieldCheck, Wrench, Lock, Mail, User, GraduationCap } from "lucide-react";

export type UserAccount = {
  name: string;
  email: string;
  college: string;
  domain: string;
  role: "teammate" | "lead";
};

export function AuthPortal({
  onSuccess,
  onBack,
}: {
  onSuccess: (user: UserAccount) => void;
  onBack: () => void;
}) {
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [accountType, setAccountType] = useState<"teammate" | "lead">("teammate");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [domain, setDomain] = useState("Software Systems");
  const [password, setPassword] = useState("");
  const [accessKey, setAccessKey] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    if (mode === "signup" && (!name.trim() || !college.trim())) {
      setError("Please fill in your full name and college.");
      return;
    }
    if (accountType === "lead" && accessKey.trim().toUpperCase() !== "THEOS-LEAD") {
      setError("Invalid Team Lead invite key. Use THEOS-LEAD to test.");
      return;
    }

    const user: UserAccount = {
      name: name.trim() || email.split("@")[0],
      email: email.trim(),
      college: college.trim() || "Inter-College Network",
      domain,
      role: accountType,
    };
    localStorage.setItem("theos_user", JSON.stringify(user));
    onSuccess(user);
  };

  return (
    <section className="mx-auto max-w-lg px-4 pt-12 pb-24">
      <div className="liquid-glass rounded-[2.25rem] p-8 md:p-10 space-y-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#2563EB]">
            ACCESS_PORTAL // 01
          </span>
          <button onClick={onBack} className="text-xs font-semibold text-slate-600 hover:text-[#0A0A0A] cursor-pointer">
            ← Back to Overview
          </button>
        </div>

        <div>
          <h1 className="font-display text-4xl uppercase tracking-tight text-[#0A0A0A]">
            {mode === "signup" ? "Join " : "Sign in to "}
            <span className="normal-case">The<span className="text-[#2563EB]">OS</span> Project</span>
          </h1>
          <p className="text-xs text-slate-600 mt-1">Select your role below to load your tailored workspace.</p>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-2 bg-slate-900/5 p-1 rounded-full border border-white/70">
          {(["signup", "login"] as const).map((m) => (
            <button key={m} type="button" onClick={() => { setMode(m); setError(""); }}
              className={`py-2 rounded-full text-xs font-semibold capitalize transition cursor-pointer ${
                mode === m ? "bg-[#0A0A0A] text-white shadow" : "text-slate-700"
              }`}>
              {m === "signup" ? "Create Account" : "Log In"}
            </button>
          ))}
        </div>

        {/* Role Selector: Builder vs Team Lead */}
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => setAccountType("teammate")}
            className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
              accountType === "teammate"
                ? "bg-[#2563EB]/10 border-[#2563EB] text-[#0A0A0A]"
                : "bg-white/55 border-white text-slate-600 hover:bg-white/80"
            }`}>
            <Wrench className="w-4 h-4 text-[#2563EB] mb-1.5" />
            <p className="text-xs font-bold">Builder</p>
            <p className="text-[11px] text-slate-500">Ship tasks & join pods</p>
          </button>

          <button type="button" onClick={() => setAccountType("lead")}
            className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
              accountType === "lead"
                ? "bg-[#2563EB]/10 border-[#2563EB] text-[#0A0A0A]"
                : "bg-white/55 border-white text-slate-600 hover:bg-white/80"
            }`}>
            <ShieldCheck className="w-4 h-4 text-[#2563EB] mb-1.5" />
            <p className="text-xs font-bold">Team Lead</p>
            <p className="text-[11px] text-slate-500">Manage pods & score</p>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name"
                  className="w-full rounded-xl bg-white/75 border border-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#2563EB]" />
              </div>
              <div className="relative">
                <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input value={college} onChange={(e) => setCollege(e.target.value)} placeholder="College / University (e.g., VIT Pune)"
                  className="w-full rounded-xl bg-white/75 border border-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#2563EB]" />
              </div>
              <select value={domain} onChange={(e) => setDomain(e.target.value)}
                className="w-full rounded-xl bg-white/75 border border-white px-3.5 py-2.5 text-sm outline-none focus:border-[#2563EB]">
                <option>Software Systems</option>
                <option>AI & Edge ML</option>
                <option>Hardware & IoT</option>
                <option>Mechanical & CAD</option>
                <option>Applied Research</option>
              </select>
            </>
          )}

          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address"
              className="w-full rounded-xl bg-white/75 border border-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#2563EB]" />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"
              className="w-full rounded-xl bg-white/75 border border-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#2563EB]" />
          </div>

          {accountType === "lead" && (
            <input value={accessKey} onChange={(e) => setAccessKey(e.target.value)}
              placeholder="Core / Team Lead Invite Key (Test: THEOS-LEAD)"
              className="w-full rounded-xl bg-blue-50/80 border border-[#2563EB]/30 px-3.5 py-2.5 font-mono text-xs outline-none focus:border-[#2563EB]" />
          )}

          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

          <button type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#2563EB] text-white font-semibold text-sm hover:bg-[#1D4ED8] transition shadow-lg shadow-blue-600/20 cursor-pointer">
            {mode === "signup" ? `Continue as ${accountType === "lead" ? "Team Lead" : "Builder"}` : "Access Workspace"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
