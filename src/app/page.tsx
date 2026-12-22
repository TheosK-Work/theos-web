"use client";
import { useEffect, useState } from "react";
import { Navbar, ViewState } from "@/components/Navbar";
import { VisitorView } from "@/components/VisitorView";
import { LeadDashboard } from "@/components/LeadDashboard";
import { TeammateWorkspace } from "@/components/TeammateWorkspace";
import { AuthPortal, UserAccount } from "@/components/AuthPortal";
import { Pod, fetchPodsFromCloud, upsertPodToCloud } from "@/lib/podStore";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [view, setView] = useState<ViewState>("visitor");
  const [user, setUser] = useState<UserAccount | null>(null);
  const [pods, setPods] = useState<Pod[]>([]);

  useEffect(() => {
    fetchPodsFromCloud().then(setPods);
    const saved = localStorage.getItem("theos_user");
    if (saved) {
      const parsed: UserAccount = JSON.parse(saved);
      setUser(parsed);
      setView(parsed.role);
    }
    if (!supabase) return;
    const channel = supabase
      .channel("theos_pods_live")
      .on("postgres_changes", { event: "*", schema: "public", table: "theos_pods" }, () => {
        fetchPodsFromCloud().then(setPods);
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const handleCreatePod = async (newPod: Pod) => {
    setPods((prev) => [newPod, ...prev]);
    await upsertPodToCloud(newPod);
  };

  const handleUpdatePod = async (updated: Pod) => {
    setPods((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    await upsertPodToCloud(updated);
  };

  const handleAuthSuccess = (account: UserAccount) => { setUser(account); setView(account.role); };
  const handleLogout = () => { localStorage.removeItem("theos_user"); setUser(null); setView("visitor"); };

  return (
    <main className="min-h-screen">
      <Navbar view={view} setView={setView} user={user} onLogout={handleLogout} />
      {view === "visitor" && <VisitorView />}
      {view === "auth" && <AuthPortal onSuccess={handleAuthSuccess} onBack={() => setView("visitor")} />}
      {view === "lead" && user && <LeadDashboard user={user} pods={pods} onCreatePod={handleCreatePod} onUpdatePod={handleUpdatePod} />}
      {view === "teammate" && user && <TeammateWorkspace user={user} pods={pods} onUpdatePod={handleUpdatePod} />}
    </main>
  );
}
