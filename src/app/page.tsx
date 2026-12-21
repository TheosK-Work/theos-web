"use client";
import { useEffect, useState } from "react";
import { Navbar, ViewState } from "@/components/Navbar";
import { VisitorView } from "@/components/VisitorView";
import { LeadDashboard } from "@/components/LeadDashboard";
import { TeammateWorkspace } from "@/components/TeammateWorkspace";
import { AuthPortal, UserAccount } from "@/components/AuthPortal";
import { Pod, loadPods, savePods } from "@/lib/podStore";

export default function Home() {
  const [view, setView] = useState<ViewState>("visitor");
  const [user, setUser] = useState<UserAccount | null>(null);
  const [pods, setPods] = useState<Pod[]>([]);

  useEffect(() => {
    setPods(loadPods());
    const saved = localStorage.getItem("theos_user");
    if (saved) {
      const parsed: UserAccount = JSON.parse(saved);
      setUser(parsed);
      setView(parsed.role);
    }
  }, []);

  const handleCreatePod = (newPod: Pod) => {
    const next = [newPod, ...pods];
    setPods(next);
    savePods(next);
  };

  const handleUpdatePod = (updated: Pod) => {
    const next = pods.map((p) => (p.id === updated.id ? updated : p));
    setPods(next);
    savePods(next);
  };

  const handleAuthSuccess = (account: UserAccount) => {
    setUser(account);
    setView(account.role);
  };

  const handleLogout = () => {
    localStorage.removeItem("theos_user");
    setUser(null);
    setView("visitor");
  };

  return (
    <main className="min-h-screen">
      <Navbar view={view} setView={setView} user={user} onLogout={handleLogout} />
      {view === "visitor" && <VisitorView />}
      {view === "auth" && (
        <AuthPortal onSuccess={handleAuthSuccess} onBack={() => setView("visitor")} />
      )}
      {view === "lead" && user && (
        <LeadDashboard user={user} pods={pods} onCreatePod={handleCreatePod} onUpdatePod={handleUpdatePod} />
      )}
      {view === "teammate" && user && (
        <TeammateWorkspace user={user} pods={pods} onUpdatePod={handleUpdatePod} />
      )}
    </main>
  );
}
