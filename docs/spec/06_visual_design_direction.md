# Visual Design Direction

## Mood
**Modern, data-dense SaaS — confident and clinical, not corporate-pharma sterile.** Think: Linear meets Vercel meets a high-end clinical UI. Calm authority. Generous whitespace. Information-rich without feeling noisy.

## Reference vibes
- **Linear** — clean grid, restraint, monochrome palette with one accent
- **Vercel dashboard** — dense data, clear hierarchy, dark/light parity
- **Stripe** — typography, depth via shadow not borders
- **Attio / Pipe** — table-heavy product, still feels designed
- **Healthcare adjacency**: Forward, Hims B2B side, Owkin — tech-forward but trust-signaling

**Avoid:** stock-photo healthcare blue gradients, hospital-website beige, Salesforce/Asana visual chaos.

## Palette

### Light mode (primary)
```
Background       #FAFAFA   (near-white, warm grey)
Surface          #FFFFFF
Surface alt      #F4F4F5   (zinc-100)
Border           #E4E4E7   (zinc-200)
Border subtle    #F4F4F5
Text primary     #18181B   (zinc-900)
Text secondary   #52525B   (zinc-600)
Text muted       #A1A1AA   (zinc-400)

Brand primary    #0F172A   (slate-900) — deep, authoritative
Brand accent     #14B8A6   (teal-500) — clinical-fresh, not tech-bro blue
                 alt: #0EA5E9 (sky-500) for a brighter take

Status:
  Green / Healthy   #10B981 (emerald-500)
  Amber / At Risk   #F59E0B (amber-500)
  Red / Off Track   #EF4444 (red-500)
  Blue / Info       #3B82F6 (blue-500)
  Grey / Pending    #71717A (zinc-500)
```

### Dark mode (parity required — this is a power-user tool)
```
Background       #09090B   (zinc-950)
Surface          #18181B   (zinc-900)
Surface alt      #27272A   (zinc-800)
Border           #27272A
Text primary     #FAFAFA
Text secondary   #A1A1AA
Brand accent     #2DD4BF   (teal-400, brighter for dark mode)
```

## Typography
- **Sans**: Inter (variable). Fallback: system-ui.
- **Display / numbers**: Inter with `font-feature-settings: "tnum"` for tabular numerals on KPI cards.
- **Mono**: JetBrains Mono or Geist Mono for SKU codes, IDs.

Type scale (Tailwind):
- Hero / KPI numbers: `text-3xl` to `text-5xl`, font-semibold, tracking-tight
- Page title: `text-2xl` font-semibold
- Section title: `text-lg` font-medium
- Body: `text-sm` (yes, small — this is a dense product)
- Caption: `text-xs` text-muted

## Spacing & density
- Default container max-width: ~1440px
- Sidebar width: 240px
- Top bar height: 56px
- Card padding: 24px (`p-6`)
- Card gap: 16px (`gap-4`)
- Table row height: 44px

## Components (shadcn/ui foundation)
Use shadcn/ui as the component library base. Lean on:
- Card, Button, Input, Select, DatePicker
- Table (with sticky header)
- Tabs, Sheet (drawer), Dialog
- Badge (for status pills)
- Avatar, Tooltip
- Progress, Skeleton

Custom components to design:
- **Phase Progress Bar** — 5 dots/segments, 3 states each
- **Health Pill** — colored badge with icon (🟢 / 🟡 / 🔴)
- **Heatmap Cell** — colored block with launch name + phase indicator
- **Mini Sparkline** — for trend microcharts
- **AI Insight Card** — distinct treatment (subtle gradient or accent left-border) so users know this is LLM output, not raw data

## Status pills
```
🟢 On Track    bg-emerald-50  text-emerald-700  border-emerald-200
🟡 At Risk     bg-amber-50    text-amber-700    border-amber-200
🔴 Off Track   bg-red-50      text-red-700      border-red-200
🔵 Launched    bg-blue-50     text-blue-700     border-blue-200
⚪️ On Hold     bg-zinc-50     text-zinc-600     border-zinc-200
```

## Charts (Recharts)
- Use Recharts for all data viz (matches Danny's existing stack)
- Default chart colors: brand accent + zinc shades; reserve red/amber/green for status only
- KPI cards: prefer big number + delta + sparkline pattern

## Iconography
- **Lucide Icons** (already shadcn-default). Stroke-based, consistent.
- Avoid emoji in production UI except where it adds wayfinding (status pills are fine).

## Imagery
- Product images: clean white-background medical device renders (think MedTech catalog photography)
- Empty state illustrations: minimal line-art, brand-accent monochrome (no Notion-style cute drawings)

## Motion
- Subtle. Card hover: 100ms ease-out shadow + 1px translate-y
- Page transitions: fade only
- Loading: skeletons, not spinners (except for AI generation — use a shimmer or animated dots)

## Accessibility
- WCAG 2.1 AA minimum
- All status communicated via icon + color (never color alone)
- Keyboard nav for all flows; visible focus rings
- Touch targets ≥ 44px for any future mobile

## Brand voice (UI copy)
- Direct, not chatty
- "Add launch" not "Let's add a launch! 🎉"
- AI-generated content gets a subtle 🤖 marker so users always know what's machine output
- Empty states: helpful, not cute. "No launches yet. Create your first one to get started."
