# Screens & Flows

Component-level specs for the 6 priority-1 screens. Each section: layout, components, sample content, states.

---

## 1. Portfolio Dashboard `/portfolio`

**Purpose:** the home view a VP/Director opens every Monday morning. "What's coming, what's healthy, what's at risk."

### Layout (desktop)
```
┌─────────────────────────────────────────────────────────────────┐
│ [SIDEBAR]   PORTFOLIO                            [+ New Launch] │
│            ─────────────────────────────────────────────────── │
│            Q2 FY26 — 14 active launches                         │
│                                                                 │
│            ┌─KPI──┬─KPI──┬─KPI──┬─KPI──┬─KPI──┐                │
│            │ 14   │ 9    │ 3    │ 2    │ $3.2M│                │
│            │Active│ On   │ At   │Off   │Total │                │
│            │Launch│Track │ Risk │Track │Spend │                │
│            └──────┴──────┴──────┴──────┴──────┘                │
│                                                                 │
│            ┌──── PORTFOLIO HEATMAP ─────────────────────────┐   │
│            │ Launch        Phase    Health  Launch  Burn   │   │
│            │ Aetos Plate   Prep     🟢      6 wks   62%    │   │
│            │ Helix Stem    V&V      🟡      14 wks  41%    │   │
│            │ Coro PEEK     Concept  🟢      28 wks  8%     │   │
│            │ Vyne Suture   Launch   🔴      2 wks   94%    │   │
│            │ ...                                            │   │
│            └────────────────────────────────────────────────┘   │
│                                                                 │
│            ┌─ AI INSIGHTS ─────────┐  ┌─ UPCOMING (30 days)─┐  │
│            │ 🔴 Vyne Suture launch│  │ Apr 30 — Aetos       │  │
│            │   PR/wire not booked │  │   brochure approval  │  │
│            │   2 wks out          │  │ May 04 — Helix V&V   │  │
│            │ 🟡 Helix testimonial │  │   gate review        │  │
│            │   slipping behind    │  │ May 12 — Vyne launch │  │
│            │ 🟢 Coro on track     │  │ ...                  │  │
│            └──────────────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Components
- **KPI Strip** — 5 cards: Active, On Track, At Risk, Off Track, Total Spend
- **Portfolio Heatmap Table** — sortable, each row = a launch, columns include current phase, health pill, weeks-to-launch, budget burn %. Phase column shows mini 5-dot progress.
- **AI Insights Panel** — 3-5 LLM-generated callouts ranked by urgency, each with severity icon and 1-line context. "Open launch" button per card.
- **Upcoming Milestones** — 30-day rolling list of dates with launch + milestone label.

### Sample data (use for design)
| Launch | Phase | Health | Weeks to Launch | Budget Burn |
|---|---|---|---|---|
| Aetos Plating System | Launch Prep | 🟢 On Track | 6 | 62% |
| Helix Stem Revision | V&V | 🟡 At Risk | 14 | 41% |
| Coro PEEK Cage | Concept | 🟢 On Track | 28 | 8% |
| Vyne Suture Anchor | Launch | 🔴 Off Track | 2 | 94% |
| Norix Cervical Plate | Feasibility | 🟢 On Track | 22 | 22% |
| Strata Cement Gun | Launch & PMS | 🟢 On Track | -3 | 88% |

---

## 2. Launches List `/launches`

**Purpose:** filter and find launches.

### Layout
- Top: filter chips (Phase, Status, Owner, Device Class, FY Quarter)
- Toggle: List | Kanban | Gantt
- Table columns: Name, Phase (5-dot progress), Status, Owner avatar, Target launch date, Weeks to launch, Budget burn, Last activity

### States
- Empty (no launches): hero illustration + "Create your first launch" CTA
- Filtered (no matches): "No launches match these filters — clear filters"

---

## 3. Launch Detail / Overview `/launches/:id/overview`

**Purpose:** the single launch command center. The most-used page.

### Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Portfolio                                              │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [PRODUCT IMG]  Aetos Plating System         🟢 On Track     │ │
│ │                Class II · 510(k) · Ortho                    │ │
│ │                Target launch: Jun 12, 2026  ⏱ 6 weeks       │ │
│ │                                                              │ │
│ │ Positioning  ─────────────────────────────────────────  ✏️  │ │
│ │ For orthopedic surgeons performing complex distal radius    │ │
│ │ fractures, Aetos is the only variable-angle plating system  │ │
│ │ engineered for sub-3mm cortical fixation.                   │ │
│ │                                                              │ │
│ │ One-liner: "Stronger fixation. Smaller footprint."          │ │
│ │ [🤖 Regenerate]                                              │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Tabs:  [Overview] Timeline  Tasks  Assets  Budget  Risks  ...   │
│                                                                  │
│ ┌─ PHASE PROGRESS ──────────────────────────────────────────┐   │
│ │ ●━━━━●━━━━●━━━━●━━━━○                                      │   │
│ │ Concept  Feas  V&V  Prep  Launch                           │   │
│ │ ✓ Done   ✓ Done ✓ Done [in progress]                       │   │
│ └────────────────────────────────────────────────────────────┘   │
│                                                                  │
│ ┌─Tasks────────┐ ┌─Budget──────┐ ┌─Asset Readiness────────┐    │
│ │ 24 / 38 done │ │ $186K /$300K │ │ 12 / 18 approved        │    │
│ │ [donut chart]│ │ 62% burn     │ │ [stacked bar by type]   │    │
│ └──────────────┘ └──────────────┘ └─────────────────────────┘    │
│                                                                  │
│ ┌─ RISKS & ISSUES ──────────────────────────────────────────┐   │
│ │ 🔴 PR wire not booked, 2 weeks to launch — @sarah         │   │
│ │ 🟡 Surgeon testimonial 1 wk behind — @marcus              │   │
│ └────────────────────────────────────────────────────────────┘   │
│                                                                  │
│ ┌─ RECENT ACTIVITY ─────────────────────────────────────────┐   │
│ │ • Marcus approved hero animation v3 — 2h ago              │   │
│ │ • Sarah marked "Sales sheet draft" complete — yesterday   │   │
│ │ • V&V gate passed by RA team — 3 days ago                 │   │
│ └────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
```

### Components
- **Hero Card** — product image, name, status pill, regulatory metadata, target date with countdown, positioning + one-liner with edit/regenerate actions
- **Phase Progress Bar** — 5 dots with state (done/in-progress/pending), names beneath
- **Stat Cards** (3-up) — Tasks, Budget, Asset Readiness with mini-charts
- **Risks/Issues Panel** — sorted by severity, each shows assignee
- **Activity Feed** — chronological with avatars and verbs

---

## 4. Launch Detail / Timeline `/launches/:id/timeline`

**Purpose:** see the launch on a calendar. Spot dependencies and slippage.

### Layout
- Horizontal Gantt chart
- Y-axis: phases (5 swimlanes) or task categories (Marketing, Creative, Sales Enablement, RA-light, Supply)
- X-axis: time (weeks/months toggle)
- Phase boundaries shown as gates (diamond markers) with criteria checklist on hover
- Today line in red
- Dependency arrows between tasks
- Filter chips at top

### Interaction
- Drag task bars to reschedule
- Click a gate to see its criteria + open/passed status
- Hover task: shows owner, status, dependencies

---

## 5. New Launch Wizard `/launches/new`

**Purpose:** create a launch in 5 minutes. Showcase the AI positioning generator.

### Steps
**Step 1 — Basics**
- Product name *
- Internal code/SKU
- Device class (I/II/III)
- Regulatory pathway (510(k), De Novo, PMA, Exempt)
- Target launch date *
- Therapeutic area / category

**Step 2 — Brief (for AI positioning)**
- Target audience: who uses this? (free text + suggestions)
- Primary clinical need / problem solved
- Top 3 differentiators
- Closest competitor + how this is different
- Key clinical claim(s) (with evidence source)
- Tone preferences (clinical / bold / understated)

**Step 3 — AI Generated Positioning**
- Show 3 candidate positioning statements
- Show 3 one-liner options
- Show value prop draft
- "Regenerate" button + per-card edit button
- "Use this" CTA

**Step 4 — Phase template**
- Default: 5-phase MedTech standard
- Optional: customize phase names, gate criteria
- Pull tasks from a template library? (v2)

**Step 5 — Stakeholders & Budget**
- Assign owner
- Add team members + RACI roles
- Total budget allocation
- Skip option for now

→ "Create launch" → redirects to launch detail / overview

---

## 6. Calendar View `/calendar`

**Purpose:** "what's happening across all launches in May?"

### Layout
- Month / Quarter / Year toggle
- Sidebar: filter by launch (multi-select), category (Marketing, Sales, Regulatory, etc.), milestone type (Gate, Task Due, Launch Date, KOL Event)
- Each event: color-coded by launch (e.g., Aetos = blue, Helix = orange) with category icon
- Hover: launch + task name + owner
- Click: drawer with details

### Sample events
- May 4: Helix V&V gate review
- May 12: Vyne Suture launch (🚀 launch day)
- May 14: Aetos brochure approval due
- May 20: Coro KOL advisory board
- May 28: Strata Q2 PMS report

---

## Empty states (worth designing)
- No launches yet → "Create your first launch" with CTA to wizard
- No tasks in a phase → "No tasks yet — add the first one"
- No assets → "Drag files or paste a Veeva URL"

## Error states
- Failed AI generation → "Couldn't generate positioning — try refining the brief or [retry]"
- Integration disconnected → yellow banner top of screen
