"use client";
import { LogOut, UserCheck } from "lucide-react";
import { UserAccount } from "./AuthPortal";

export type ViewState = "visitor" | "auth" | "lead" | "teammate";

export function Navbar({ view, setView, user, onLogout }: {
  view: ViewState; setView: (v: ViewState) => void; user: UserAccount | null; onLogout: () => void;
}) {
  return (
    <header className="sticky top-3 sm:top-5 z-50 mx-auto max-w-5xl px-3 sm:px-4">
      <nav className="liquid-glass rounded-full px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2">
        <button
          onClick={() => setView("visitor")}
          className="flex items-center font-display text-xl sm:text-2xl font-bold tracking-tight select-none cursor-pointer shrink-0"
        >
          <span className="text-[#0A0A0A]">The</span>
          <span className="text-[#2563EB]">OS</span>
          <span className="text-[#0A0A0A] ml-1">Project</span>
        </button>

        {!user ? (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setView("visitor")}
              className={`hidden xs:inline-block px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                view === "visitor" ? "text-[#0A0A0A]" : "text-slate-600"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setView("auth")}
              className="px-4 sm:px-5 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer whitespace-nowrap"
            >
              Login / Sign Up
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              onClick={() => setView(user.role)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/25 text-xs font-semibold text-[#0A0A0A] cursor-pointer min-w-0"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
              <span className="truncate max-w-[85px] sm:max-w-none">{user.name}</span>
              <span className="font-mono text-[9px] sm:text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#2563EB] text-white shrink-0">
                {user.role === "lead" ? "Lead" : "Builder"}
              </span>
            </button>
            <button
              onClick={onLogout}
              title="Log Out"
              className="p-2 rounded-full bg-white/70 border border-white text-slate-700 hover:text-red-600 transition cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
