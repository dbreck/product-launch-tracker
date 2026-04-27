# AI Features

## 1. Brief → Positioning Generator (MVP)

### Flow
1. User completes the New Launch Wizard Step 2 brief
2. System sends a structured prompt to Claude API
3. Claude returns 3 positioning candidates + 3 one-liners + value prop draft
4. User selects/edits/regenerates
5. Selected output saved to `launches.positioning_statement`, `launches.one_liner`, `launches.value_proposition`

### Input schema
```json
{
  "product_name": "Aetos Plating System",
  "device_class": "II",
  "regulatory_pathway": "510k",
  "therapeutic_area": "orthopedic",
  "target_audience": "Orthopedic surgeons performing complex distal radius fractures",
  "primary_clinical_need": "Strong fixation in osteoporotic bone with minimal soft tissue disruption",
  "differentiators": [
    "Variable-angle locking technology",
    "3mm low-profile design",
    "Anatomically pre-contoured for distal radius"
  ],
  "competitor": "Synthes VA-LCP",
  "competitive_gap": "Larger profile, fixed-angle in some configurations",
  "key_claims": [
    {"claim": "30% lower implant profile", "evidence": "Internal benchtop testing report TR-2024-118"},
    {"claim": "Variable angle from 0-15°", "evidence": "Design verification document DV-2024-441"}
  ],
  "tone": "clinical_confident"
}
```

### Output schema
```json
{
  "positioning_statements": [
    {
      "statement": "For orthopedic surgeons performing complex distal radius fractures, Aetos is the only variable-angle plating system engineered for sub-3mm cortical fixation in osteoporotic bone — combining anatomical pre-contouring with 0-15° angular freedom unmatched by Synthes VA-LCP.",
      "rationale": "Leads with target user, plants flag on profile + variable angle, names the gap"
    },
    { "statement": "...", "rationale": "..." },
    { "statement": "...", "rationale": "..." }
  ],
  "one_liners": [
    "Stronger fixation. Smaller footprint.",
    "Variable angle. Vanishing profile.",
    "Built for the bone you're given."
  ],
  "value_proposition": "Aetos delivers the strongest fixation available in osteoporotic distal radius fractures while reducing implant profile by 30% — giving surgeons more angular freedom and patients less hardware prominence.",
  "warnings": [
    "Claim '30% lower implant profile' is comparative — confirm it has competitor-specific substantiation cleared by RA before external use.",
    "Drafted positioning is for internal/strategy use; copy must be MLR-reviewed before promotional deployment."
  ]
}
```

### Prompt scaffold (server-side)
```
You are a medical device positioning strategist. You write internal-strategy positioning, not external promotional copy. Do not make claims that aren't substantiated by the provided evidence.

Write three (3) candidate positioning statements for the product below. Use the format:

"For [target] who [need], [product] is the [category] that [differentiator] unlike [competitor] which [gap]."

Then write three (3) one-liners (5-9 words). Then a value proposition paragraph (40-60 words).

If any claim lacks substantiation, list it under "warnings". Do NOT include claims about clinical superiority, mortality, or reimbursement unless explicitly substantiated in the input.

Product brief:
[INPUT JSON]
```

### Guardrails
- Do not make superiority claims without substantiation in input
- Do not generate claims about reimbursement, mortality, life-saving, or "FDA approved" wording
- Always return a `warnings` array — empty if clean
- Cap output length to prevent runaway generation
- Log every input/output pair to `ai_generations` table for QA + audit

### UI treatment
- Distinct visual: subtle gradient background or left border in brand-accent
- 🤖 icon and "AI-generated draft — review before use" footnote
- Per-card actions: Edit, Regenerate this one, Use this
- Show warnings prominently if present

---

## 2. Portfolio AI Insights (MVP)

### Flow
1. Run nightly (or on-demand from dashboard "Refresh insights" button)
2. Pull current state of all launches: phase, days-to-launch, tasks open/overdue, budget burn, gate status, recent activity
3. Send structured summary to Claude with prompt: "Identify 3-5 things that warrant the VP's attention. Rank by urgency. Output one-sentence callout + recommended action."
4. Cache response in `org_insights` table, render on Portfolio Dashboard

### Sample output
```json
{
  "insights": [
    {
      "severity": "critical",
      "launch_id": "...",
      "callout": "Vyne Suture launches in 2 weeks but PR/wire is not booked and sales sheet is still in MLR review.",
      "action": "Contact Sarah today; consider 1-week launch slip if assets aren't approved by Friday."
    },
    {
      "severity": "warning",
      "launch_id": "...",
      "callout": "Helix Stem surgeon testimonial commitment from Dr. Patel has not progressed past 'identified' for 4 weeks.",
      "action": "Re-engage KOL relations or substitute KOL from backup list."
    },
    {
      "severity": "info",
      "launch_id": "...",
      "callout": "Coro PEEK Cage is 3 weeks ahead of schedule — opportunity to pull launch date forward.",
      "action": "Confirm with R&D and supply chain that earlier launch is feasible."
    }
  ]
}
```

---

## 3. Off-Label / Claims Linguistic Checker (v2 — punted)

**Why deferred:** This veers into legal/regulatory territory. To do it responsibly we need:
- RA/QA SME validation of the rule set
- Curated dictionary of off-label phrases per therapeutic area
- Clear "this is a draft check, not legal review" disclaimer
- Logging/audit trail for compliance

**v2 approach (stub for later):**
- Run on every claim text + asset description on save
- Flag patterns: superiority without comparator, "cure", "safe", uncleared indications, dosage claims, off-label indications
- Surface findings in the claim/asset detail view as suggestions (not blockers)
- "Send to RA review" button auto-creates a task for RA/QA owner

---

## 4. Other AI candidates (parking lot)

- **Auto-generate launch checklist** from device class + pathway + therapeutic area
- **Status report writing** — turn current launch state into 1-page exec summary prose
- **Smart task sequencing** — given target date, propose optimal task ordering with dependencies
- **Competitive intel summarization** — paste 3 competitor product pages, get a comparison table
- **Email/Slack draft** — "Notify the team that Aetos hit V&V gate" → drafts the message
