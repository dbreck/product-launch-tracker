# MedDevice Launch Tracker — Spec Set

Working name: **Launch Command Center** (placeholder)

This folder is the v0 spec for an MVP design pass. Hand `08_claude_design_brief.md` to Claude.ai/design as the primary prompt; the rest is supporting context.

## Files

| File | What it is |
|---|---|
| `01_product_overview.md` | One-pager: wedge, ICP, value prop, killer features |
| `02_information_architecture.md` | Site map, navigation, screen inventory |
| `03_screens_and_flows.md` | Screen-by-screen specs with components and content |
| `04_data_model.md` | Postgres DDL — entities and relationships |
| `05_feature_list_mvp.md` | MVP feature list with effort/impact framing |
| `06_visual_design_direction.md` | Style, palette, type, mood, references |
| `07_ai_features.md` | AI brief → positioning generator spec |
| `08_claude_design_brief.md` | **The paste-ready prompt for Claude.ai/design** |

## Decisions locked
- Wedge: marketing-led launch ops (narrow first)
- ICP: mid-market Class II device companies
- Phase model: 5 phases (Concept → Feasibility → V&V → Launch Prep → Launch & PMS)
- Stack assumption: React + Vite + Tailwind + shadcn/ui + Supabase
- v2 punt list: full MLR/off-label AI checks (legal scope), full RA/QA workflows, payer/reimbursement modules

## Open / TBD
- Final product name
- Pricing tier structure (placeholder: $12K starter / $40K mid / $150K enterprise)
- Specific Salesforce/Veeva integration depth
