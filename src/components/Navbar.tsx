"use client";
import { LogOut, UserCheck } from "lucide-react";
import { UserAccount } from "./AuthPortal";

export type ViewState = "visitor" | "auth" | "lead" | "teammate";

export function Navbar({
  view,
  setView,
  user,
  onLogout,
}: {
  view: ViewState;
  setView: (v: ViewState) => void;
  user: UserAccount | null;
  onLogout: () => void;
}) {
  return (
    <header className="sticky top-5 z-50 mx-auto max-w-5xl px-4">
      <nav className="liquid-glass rounded-full px-6 py-2.5 flex items-center justify-between gap-4">
        <button
          onClick={() => setView("visitor")}
          className="flex items-center font-display text-2xl font-bold tracking-tight select-none cursor-pointer"
        >
          <span className="text-[#0A0A0A]">The</span>
          <span className="text-[#2563EB]">OS</span>
          <span className="text-[#0A0A0A] ml-1.5">Project</span>
        </button>

        {!user ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("visitor")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                view === "visitor" ? "text-[#0A0A0A]" : "text-slate-600 hover:text-[#0A0A0A]"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setView("auth")}
              className="px-5 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer"
            >
              Login / Sign Up
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setView(user.role)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/25 text-xs font-semibold text-[#0A0A0A] cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{user.name}</span>
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#2563EB] text-white">
                {user.role === "lead" ? "Team Lead" : "Builder"}
              </span>
            </button>
            <button
              onClick={onLogout}
              title="Log Out"
              className="p-2 rounded-full bg-white/70 border border-white text-slate-700 hover:text-red-600 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
