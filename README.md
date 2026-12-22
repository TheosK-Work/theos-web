# TheOS Project

**Stop building in isolation.**  
A 100% free, inter-college engineering network for overlooked builders and serious problem-solvers. Vetted students across **Software Systems**, **AI & Edge ML**, **Hardware & IoT**, **Mechanical & CAD**, and **Applied Research** collaborate in focused project pods with senior guidance, resource backing, and proof-of-work evaluation.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 (Custom Specular Liquid Glass & Hairline Grid System)
- **Motion & Smooth Scrolling:** Framer Motion + Lenis Inertia Scroll
- **Icons:** Lucide React
- **State & Sync Engine:** Synchronized Client Store (`src/lib/podStore.ts`) ready for Supabase/PostgreSQL migration

---

## Three-Role Architecture

### 1. Public Visitor Overview
- **Hero & Event Telemetry:** Mission statement, direct WhatsApp community onboarding, and registration CTA for the **First Knowledge Session (27 Dec 2026)**.
- **Scroll-Scrubbed Domain Convergence Canvas:** Sticky viewport scrollytelling powered by Framer Motion & Lenis that draws live SVG circuit connections linking all **5 engineering disciplines** into a unified **TheOS Pod**.
- **Operational Protocol & Social Proof:** Clean breakdown of 1-on-1 interview vetting, cross-domain pods, proof-of-work backing, network metrics, and builder testimonials.

### 2. Team Lead Workspace
- **Pod Creation & Auto-Key Generation:** Team Leads launch new cross-domain pods with a title, discipline tags, project brief, and initial references—automatically generating a unique **`THEOS-XXXX` invite key**.
- **Pod Governance & Stage Control:** Advance pod lifecycle stages (`IDEATION` → `RESEARCH` → `PROTOTYPING` → `SHIPPED`) and edit the **About** specification inline at any time.
- **Builder Evaluation & Scoring:** Award points directly on individual research appends or via the **Score Builders** panel, updating the live Pod Leaderboard in real time.

### 3. Builder Workspace
- **Key-Gated Pod Entry:** Builders enter the special `THEOS-XXXX` invite key mailed after clearing their interview to unlock and join their assigned pod.
- **Multi-Pod Access:** View all joined pods, track active leads, and launch directly into any dedicated Pod Room.

---

## Inside Every Pod Room (Core Engineering Loop)

Every joined pod opens a focused, 7-tab collaborative engineering workspace:

1. **About & Resources (`About`):**
   - Project overview (editable anytime by the Team Lead).
   - Shared repository of external documentation, GitHub repos, schematics, and IEEE/arXiv references.
2. **Living RFCs & Architecture Decision Records (`RFC & ADRs`):**
   - Create technical **RFCs** with lifecycle statuses (`DRAFT` → `UNDER REVIEW` → `APPROVED` → `DEPRECATED`).
   - Record immutable **ADRs** documenting the context, alternatives considered, and accepted trade-offs so remote teammates never re-debate settled architectural choices.
3. **Sprint Kanban & PR Sync (`Board`):**
   - Track engineering tickets (`TODO` → `IN PROGRESS` → `SHIPPED`) with explicit dependency tags (`Blocked by TSK-101`).
   - **Sync PR Merge:** One-click PR merge sync that automatically moves tickets to `SHIPPED` and records an audit event.
4. **Research & Work Appends (`Research`):**
   - Log structured research findings, experimental benchmarks, and proof links for teammates.
   - **Blocker Flagging:** Mark entries as `Flag Blocker` to highlight bottlenecks for the Team Lead.
   - **Direct Entry Scoring:** Team Leads can award points directly on logged research entries.
5. **Async Check-Ins, Handoffs & Focus Status (`Async`):**
   - **Live Focus Presence:** Set current status (`Available for Pairing`, `Deep Work — DND`, `Async Only`).
   - **Structured Standups & EOD Handoffs:** Log 3-question async updates (*Shipped / Next / Blockers*) or pass work cleanly across time zones.
6. **Engineering Trade-Off Debates (`Debate`):**
   - Topic-based technical threads categorized by `PROPOSAL`, `COUNTER`, and `SYNTHESIS` to reach optimal engineering decisions.
7. **Live Pod Leaderboard (`Leaderboard`):**
   - Real-time ranking of builders ordered by total points earned and research appends logged.
8. **Global Unified Search & Audit Trail (`Ctrl + K`):**
   - Press **`Ctrl + K`** (or `Cmd + K`) anywhere inside a pod to search across RFCs, ADRs, tasks, research entries, and links—or inspect the chronological **Audit Trail**.

---

## Local Development Setup

```powershell
# 1. Clone the repository and enter the folder
git clone https://github.com/<your-username>/theos-web.git
cd theos-web

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open **`http://localhost:3000`** in your browser.

### Demo Credentials
- **Team Lead Invite Key:** `THEOS-LEAD`
- **Sample Builder Pod Key:** `THEOS-8421`

---

## Planned Roadmap (Phase 2)
- Persistent cloud backend & authentication via **Supabase (PostgreSQL)**
- Live **GitHub Webhooks** for automated commit and CI/CD status sync
- Interactive **System Architecture Whiteboard** with audio pins
- **AI Catch-Up Summaries** for 24-hour pod activity digests


