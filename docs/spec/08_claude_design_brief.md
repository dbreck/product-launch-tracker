# Design Brief — paste this into Claude.ai/design

---

## Project: Launch Command Center

A B2B SaaS product for medical device marketing teams to track multiple concurrent product launches. Modern, data-dense dashboard SaaS — think Linear meets a clinical-grade operations tool. Confident and authoritative, not corporate-pharma sterile.

## Who uses it
Product marketing managers, brand directors, sales enablement leads, and VPs of Marketing at mid-market Class II medical device companies. They're running 10–20 product launches per fiscal year and currently coordinate via spreadsheets, Asana, and status decks. They need one command center that shows what's coming, what's healthy, and what's at risk across the entire portfolio.

## Tone & feel
- Modern SaaS dashboard aesthetic: Linear / Vercel / Stripe-tier polish
- Calm authority — generous whitespace, dense but breathable
- Light mode primary; design dark mode parity if possible
- No stock-photo healthcare blue gradients, no Notion-cute illustrations

## Visual system
- **Type:** Inter (variable), tabular numerals on data
- **Background:** #FAFAFA (light) / #09090B (dark)
- **Surface:** #FFFFFF / #18181B
- **Border:** #E4E4E7 / #27272A
- **Text primary:** #18181B / #FAFAFA
- **Brand primary:** #0F172A (slate-900)
- **Brand accent:** #14B8A6 (teal-500) — clinical-fresh
- **Status:** Emerald #10B981 (on track) · Amber #F59E0B (at risk) · Red #EF4444 (off track) · Blue #3B82F6 (info/launched)
- **Components:** shadcn/ui foundation, Lucide icons, Recharts for data viz

## Layout shell (every screen uses this)
- **Left sidebar (240px)** — nav: Portfolio, Launches, Calendar, Assets, Reports, Inbox, Settings. Org logo top, user avatar bottom.
- **Top bar (56px)** — page title left, global search center, "+ New" button + notifications + avatar right.
- **Main content** — max-width ~1440px, generous padding.

---

## Screens to design (in priority order)

### 1. PORTFOLIO DASHBOARD (the home page — most important)
The Monday-morning view for a VP or Director. Must look great in screenshot/demo.

**Above the fold:**
- Page title: "Portfolio" with subtitle "Q2 FY26 — 14 active launches"
- KPI strip — 5 cards in a row:
  - **Active Launches** — `14`
  - **On Track** — `9` with green dot
  - **At Risk** — `3` with amber dot
  - **Off Track** — `2` with red dot
  - **Total Spend** — `$3.2M / $5.1M` with mini progress bar

**Center — Portfolio Heatmap Table:**
A table with these rows (use this exact data):

| Launch | Phase | Health | Weeks to Launch | Budget Burn |
|---|---|---|---|---|
| Aetos Plating System | Launch Prep | 🟢 On Track | 6 | 62% |
| Helix Stem Revision | V&V | 🟡 At Risk | 14 | 41% |
| Coro PEEK Cage | Concept | 🟢 On Track | 28 | 8% |
| Vyne Suture Anchor | Launch | 🔴 Off Track | 2 | 94% |
| Norix Cervical Plate | Feasibility | 🟢 On Track | 22 | 22% |
| Strata Cement Gun | Launch & PMS | 🔵 Launched | -3 | 88% |

The "Phase" column should show a mini 5-dot progress indicator (filled/in-progress/pending). The "Health" column should be a colored status pill (icon + text). "Budget Burn" should be a thin horizontal progress bar with percentage.

**Right rail (split into two stacked panels):**

*AI Insights Panel* — 3 cards, each with a severity icon, one-sentence callout, and "View launch" link. Use these exact insights:
- 🔴 **Vyne Suture** launches in 2 weeks but PR/wire is not booked and sales sheet is still in MLR review.
- 🟡 **Helix Stem** surgeon testimonial commitment from Dr. Patel has not progressed for 4 weeks.
- 🟢 **Coro PEEK** is 3 weeks ahead of schedule — opportunity to pull launch date forward.

Treat these AI cards visually distinct — subtle gradient background or left accent border with a 🤖 icon and "AI-generated insight" caption. Make it clear this is machine output.

*Upcoming Milestones (30 days):* compact date-list with launch + event:
- Apr 30 — Aetos brochure approval due
- May 04 — Helix V&V gate review
- May 12 — Vyne Suture launch day 🚀
- May 14 — Aetos sales training kickoff
- May 20 — Coro KOL advisory board
- May 28 — Strata Q2 PMS report

---

### 2. LAUNCH DETAIL — OVERVIEW PAGE
Single-launch command center. Use **"Aetos Plating System"** as the example.

**Hero card** at top:
- Product image (placeholder: medical implant render, white background)
- Product name "Aetos Plating System" + status pill "🟢 On Track"
- Metadata row: "Class II · 510(k) · Orthopedic"
- Target launch date: "Jun 12, 2026" with countdown chip "⏱ 6 weeks"
- **Positioning section:**
  - Label "Positioning" with ✏️ edit icon
  - Statement: *"For orthopedic surgeons performing complex distal radius fractures, Aetos is the only variable-angle plating system engineered for sub-3mm cortical fixation in osteoporotic bone."*
  - One-liner label + value: *"Stronger fixation. Smaller footprint."*
  - Small button: "🤖 Regenerate"

**Tab nav** below hero: `Overview` (active) · `Timeline` · `Tasks` · `Assets` · `Budget` · `Risks` · `Stakeholders` · `Activity`

**Phase Progress Bar** (full-width):
5 segments labeled `Concept` · `Feasibility` · `V&V` · `Launch Prep` · `Launch & PMS`. First three filled (complete), fourth in progress (highlighted), fifth pending. Show a small "Gate" diamond marker between each segment with status (✓ passed, ○ pending).

**3-up stat cards row:**
- **Tasks** — `24 / 38 complete` with donut chart
- **Budget** — `$186K / $300K` with horizontal bar (62% burn)
- **Asset Readiness** — `12 / 18 approved` with stacked horizontal bar showing planned/in-progress/approved

**Risks & Issues panel:**
- 🔴 PR wire not booked, 2 weeks to launch — assigned to @sarah
- 🟡 Surgeon testimonial 1 week behind schedule — assigned to @marcus

**Recent Activity feed:**
- @marcus approved hero animation v3 — 2h ago
- @sarah marked "Sales sheet draft" complete — yesterday
- V&V gate passed by RA team — 3 days ago
- @danny created task "Book PR wire" — 4 days ago

---

### 3. LAUNCH DETAIL — TIMELINE (PHASE-GATE GANTT)
Same hero + tab nav as screen 2. Main content is a horizontal Gantt chart.

- Y-axis swimlanes (5 rows, one per phase): Concept, Feasibility, V&V, Launch Prep, Launch & PMS
- X-axis: 12 months of weekly columns (Oct 2025 – Sep 2026)
- Task bars in each swimlane, colored by category (Marketing/teal, Creative/purple, Sales Enablement/blue, Regulatory/amber, Other/zinc)
- Diamond markers between phases for gates (filled if passed, outlined if pending)
- A vertical red "Today" line at Apr 27, 2026
- Filter chips above the Gantt: `All categories ✓` `Marketing ✓` `Creative ✓` `Sales Enablement ✓` `Regulatory ✓`
- Zoom toggle: `Week | Month | Quarter`

---

### 4. NEW LAUNCH WIZARD — STEP 3 (AI POSITIONING RESULTS)
Modal or full-page wizard. Show the moment after Claude generates positioning — this is the "wow" demo.

**Layout:**
- Wizard step indicator at top: 5 dots, step 3 highlighted with label "AI-Generated Positioning"
- Subtitle: "Based on your brief, here are three positioning candidates. Pick one, edit it, or regenerate."

**3 positioning candidate cards** (vertical stack):

Card 1 (selected/highlighted state):
> "For orthopedic surgeons performing complex distal radius fractures, **Aetos** is the only variable-angle plating system engineered for sub-3mm cortical fixation in osteoporotic bone — combining anatomical pre-contouring with 0–15° angular freedom unmatched by Synthes VA-LCP."
>
> *Why this works: Leads with target user, plants the flag on profile + angular freedom, names the competitive gap.*
>
> Buttons: `Edit` `Regenerate` `Use this ✓`

Card 2:
> "Aetos delivers the lowest-profile variable-angle distal radius plate available — engineered for the osteoporotic bone where conventional locking systems fail."
>
> Buttons: `Edit` `Regenerate` `Use this`

Card 3:
> "When fixation matters most and bone quality is least forgiving, Aetos is the variable-angle system orthopedic surgeons reach for — pre-contoured, low-profile, and engineered for the geometry of real-world distal radius fractures."
>
> Buttons: `Edit` `Regenerate` `Use this`

**Below positioning cards:**

*One-liner candidates* (3 chips/tags):
- "Stronger fixation. Smaller footprint."
- "Variable angle. Vanishing profile."
- "Built for the bone you're given."

*Value proposition draft* in its own card with edit button:
> "Aetos delivers the strongest fixation available in osteoporotic distal radius fractures while reducing implant profile by 30% — giving surgeons more angular freedom and patients less hardware prominence."

**Warning callout** (yellow/amber, dismissable):
⚠️ The claim "30% lower implant profile" is comparative — confirm RA-cleared substantiation before any external use.

**Footer:** `← Back` `Skip` `Continue →`

Treat this entire screen with the AI visual treatment (subtle gradient surface, 🤖 markers).

---

### 5. CALENDAR VIEW
Cross-launch milestone calendar.

**Layout:**
- Left sidebar (filters): "Launches" (multi-select checklist with color dots: Aetos blue, Helix orange, Coro green, Vyne red, Norix purple, Strata teal); "Categories" (multi-select)
- Top toolbar: month/quarter/year toggle, "Today" button, prev/next arrows
- Main: traditional month grid for May 2026 with events colored by launch

**Sample events to populate the calendar:**
- May 4: Helix V&V gate review (orange)
- May 6: Aetos creative review (blue)
- May 12: 🚀 Vyne Suture launch (red, larger/highlighted)
- May 14: Aetos sales training (blue)
- May 18: Norix kickoff (purple)
- May 20: Coro KOL advisory board (green)
- May 22: Aetos brochure approval (blue)
- May 28: Strata Q2 PMS report (teal)

---

### 6. EMPTY STATE — NO LAUNCHES YET
For first-run experience. Centered layout:
- Minimal line-art illustration (rocket, clipboard, or abstract shape — brand-accent color)
- Headline: "No launches yet"
- Subtext: "Create your first product launch to see it light up the dashboard."
- Primary CTA button: "+ New Launch"
- Secondary link: "Import from Smartsheet" or "View sample data"

---

## Output requested
Design these 6 screens at desktop resolution (1440px wide). Light mode primary. Make Screen 1 (Portfolio Dashboard) the hero — that's what we want to demo first. Show real-feeling data, not lorem ipsum.

If you generate component-level views (status pill, KPI card, phase progress bar, AI insight card) as a small style-guide artifact, even better.

Brand voice in any UI copy: direct, confident, not chatty. "Add launch" not "Let's add a launch! 🎉"
