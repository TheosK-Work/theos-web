import { supabase } from "./supabase";

export type ResourceItem = { id: string; title: string; url: string; type: string };
export type MilestoneItem = { id: string; title: string; owner: string; due: string; status: "TODO" | "IN_PROGRESS" | "SHIPPED" };
export type ResearchEntry = {
  id: string; author: string; authorEmail: string; domain: string; title: string;
  notes: string; link: string; time: string; isBlocker?: boolean; scoreAwarded?: number;
};
export type RfcDoc = {
  id: string; kind: "RFC" | "ADR"; title: string; status: "DRAFT" | "UNDER_REVIEW" | "APPROVED" | "DEPRECATED";
  author: string; context: string; tradeoffs: string; updated: string;
};
export type KanbanTask = {
  id: string; code: string; title: string; owner: string; status: "TODO" | "IN_PROGRESS" | "SHIPPED";
  blockedBy?: string; prUrl?: string;
};
export type AsyncUpdate = {
  id: string; kind: "STANDUP" | "HANDOFF"; author: string; shipped: string; next: string; blocker: string; time: string;
};
export type DebatePost = { id: string; topic: string; stance: "PROPOSAL" | "COUNTER" | "SYNTHESIS"; author: string; body: string; time: string };
export type PodMember = { name: string; email: string; domain: string; score: number; appends: number; focus?: string };
export type PodStage = "IDEATION" | "RESEARCH" | "PROTOTYPING" | "SHIPPED";
export type Pod = {
  id: string; key: string; title: string; domains: string; leadName: string; about: string; stage?: PodStage;
  resources: ResourceItem[]; milestones: MilestoneItem[]; entries: ResearchEntry[];
  rfcs?: RfcDoc[]; tasks?: KanbanTask[]; asyncLogs?: AsyncUpdate[]; audit?: string[];
  debates: DebatePost[]; members: PodMember[];
};
const SEED_POD: Pod = {
  id: "pod-esp32", key: "THEOS-8421", title: "ESP32 Edge AI Voice Node",
  domains: "Hardware & IoT • AI & Edge ML", leadName: "Aradhya", stage: "PROTOTYPING",
  about: "Low-power ESP32-S3 acoustic node running quantized wake-word inference with sub-20ms latency and zero cloud dependency.",
  resources: [{ id: "r1", title: "ESP-SR Acoustic Docs", url: "https://github.com", type: "Repo" }],
  milestones: [{ id: "m1", title: "I2S DMA Ring-Buffer Firmware", owner: "Aarav K.", due: "28 Dec", status: "SHIPPED" }],
  rfcs: [{ id: "rfc1", kind: "ADR", title: "Use INT8 Quantization over FP16", status: "APPROVED", author: "Aradhya", context: "SRAM budget capped at 512KB.", tradeoffs: "1.2% accuracy drop for 3.1x faster inference.", updated: "2h ago" }],
  tasks: [{ id: "t1", code: "TSK-101", title: "Wire I2S MEMS mic DMA buffer", owner: "Aarav K.", status: "SHIPPED", prUrl: "https://github.com" }],
  asyncLogs: [{ id: "a1", kind: "HANDOFF", author: "Aarav K.", shipped: "16kHz PCM ring buffer merged", next: "Profile PSRAM cache misses", blocker: "None", time: "1h ago" }],
  audit: ["Aradhya approved ADR: Use INT8 Quantization over FP16"],
  entries: [{ id: "e1", author: "Aarav K.", authorEmail: "aarav@college.edu", domain: "Hardware & IoT", title: "DMA Audio Ring-Buffer Benchmark", notes: "Zero frame drops at 16kHz mono.", link: "https://github.com", time: "2h ago", scoreAwarded: 92 }],
  debates: [{ id: "d1", topic: "Quantization: INT8 vs FP16", stance: "PROPOSAL", author: "Aarav K.", body: "INT8 fits inside internal SRAM without PSRAM cache misses.", time: "1h ago" }],
  members: [{ name: "Aarav K.", email: "aarav@college.edu", domain: "Hardware & IoT", score: 92, appends: 4, focus: "Available for Pairing" }],
};

export async function fetchPodsFromCloud(): Promise<Pod[]> {
  if (!supabase) return [SEED_POD];
  const { data, error } = await supabase.from("theos_pods").select("*").order("updated_at", { ascending: false });
  if (error || !data) return [SEED_POD];
  if (data.length === 0) {
    await upsertPodToCloud(SEED_POD);
    return [SEED_POD];
  }
  return data.map((row) => ({
    id: row.id, key: row.key, title: row.title, domains: row.domains,
    leadName: row.lead_name, about: row.about, stage: row.stage,
    ...(row.data || {}),
  }));
}

export async function upsertPodToCloud(pod: Pod) {
  if (!supabase) return;
  const { id, key, title, domains, leadName, about, stage, ...rest } = pod;
  await supabase.from("theos_pods").upsert({
    id, key, title, domains, lead_name: leadName, about, stage: stage || "RESEARCH",
    data: rest, updated_at: new Date().toISOString(),
  });
}

export function generatePodKey(): string {
  return `THEOS-${Math.floor(1000 + Math.random() * 9000)}`;
}
