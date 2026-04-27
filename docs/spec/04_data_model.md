# Data Model — Postgres DDL (v0)

Built for Supabase. Every table is multi-tenant via `org_id`. RLS policies omitted for brevity but assumed.

```sql
-- ─────────────────────────────────────────────────────────────────
-- ORG / USERS
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT,
  primary_color TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES organizations(id),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  role TEXT CHECK (role IN ('admin','marketing','creative','sales_enablement','ra_qa','r_d','pmo','viewer')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────
-- LAUNCHES (core entity)
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE launches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  code TEXT,                              -- internal SKU/code
  description TEXT,
  device_class TEXT CHECK (device_class IN ('I','II','III')),
  regulatory_pathway TEXT CHECK (regulatory_pathway IN ('510k','denovo','pma','exempt','intl_only')),
  therapeutic_area TEXT,                  -- e.g. 'orthopedic', 'cardiovascular'
  target_audience TEXT,
  product_image_url TEXT,
  target_launch_date DATE,
  actual_launch_date DATE,
  current_phase_id UUID,                  -- denormalized for fast portfolio query
  status TEXT CHECK (status IN ('on_track','at_risk','off_track','on_hold','launched','archived')) DEFAULT 'on_track',
  owner_id UUID REFERENCES users(id),
  positioning_statement TEXT,
  one_liner TEXT,
  value_proposition TEXT,
  competitive_snapshot TEXT,
  ai_brief_input JSONB,                   -- store the brief used to generate positioning
  total_budget_cents BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_launches_org_status ON launches(org_id, status);
CREATE INDEX idx_launches_target_date ON launches(target_launch_date);

-- ─────────────────────────────────────────────────────────────────
-- PHASES & GATES
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE phases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  name TEXT NOT NULL,                     -- 'Concept','Feasibility','V&V','Launch Prep','Launch & PMS'
  ordinal INT NOT NULL,
  status TEXT CHECK (status IN ('not_started','in_progress','complete','blocked')) DEFAULT 'not_started',
  started_at DATE,
  completed_at DATE,
  target_completion DATE
);

CREATE TABLE gates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phase_id UUID NOT NULL REFERENCES phases(id) ON DELETE CASCADE,
  name TEXT NOT NULL,                     -- 'Design Freeze', 'V&V Complete', 'FDA Cleared', 'Launch Approved'
  description TEXT,
  status TEXT CHECK (status IN ('pending','passed','failed')) DEFAULT 'pending',
  passed_at TIMESTAMPTZ,
  passed_by UUID REFERENCES users(id),
  criteria JSONB                          -- array of checklist items
);

-- ─────────────────────────────────────────────────────────────────
-- TASKS
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  phase_id UUID REFERENCES phases(id),
  category TEXT CHECK (category IN ('marketing','creative','sales_enablement','regulatory','clinical','supply_chain','training','digital','pr','other')),
  name TEXT NOT NULL,
  description TEXT,
  owner_id UUID REFERENCES users(id),
  status TEXT CHECK (status IN ('not_started','in_progress','review','complete','blocked')) DEFAULT 'not_started',
  priority TEXT CHECK (priority IN ('low','med','high','critical')) DEFAULT 'med',
  due_date DATE,
  completed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE task_dependencies (
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  depends_on_task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  PRIMARY KEY (task_id, depends_on_task_id)
);

-- ─────────────────────────────────────────────────────────────────
-- ASSETS
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id),
  type TEXT CHECK (type IN ('photography','animation','tutorial_video','technique_video','brochure','sales_sheet','product_page','landing_page','social','pr','print_ad','email','other')),
  name TEXT NOT NULL,
  url TEXT,                               -- Veeva, Drive, Dropbox, S3
  thumbnail_url TEXT,
  status TEXT CHECK (status IN ('planned','in_progress','review','approved','live','archived')) DEFAULT 'planned',
  approver_id UUID REFERENCES users(id),
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────
-- CLAIMS
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  claim_text TEXT NOT NULL,
  evidence_source TEXT,
  evidence_url TEXT,
  status TEXT CHECK (status IN ('draft','mlr_review','approved','rejected')) DEFAULT 'draft',
  approved_at TIMESTAMPTZ,
  notes TEXT
);

-- ─────────────────────────────────────────────────────────────────
-- KOLs (light v1 — full workflow in v2)
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE kols (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  institution TEXT,
  specialty TEXT,
  status TEXT CHECK (status IN ('identified','engaged','committed','testimonial_received','published')) DEFAULT 'identified',
  testimonial_url TEXT,
  notes TEXT
);

-- ─────────────────────────────────────────────────────────────────
-- STAKEHOLDERS (RACI)
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE stakeholders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  raci TEXT CHECK (raci IN ('responsible','accountable','consulted','informed')),
  function TEXT                           -- 'marketing','creative','ra_qa', etc.
);

-- ─────────────────────────────────────────────────────────────────
-- BUDGET
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE budget_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  phase_id UUID REFERENCES phases(id),
  category TEXT CHECK (category IN ('creative_production','photography_video','animation','print','digital_advertising','pr_wire','trade_shows','kol_engagement','sales_enablement','training','agency_fees','other')),
  name TEXT NOT NULL,
  vendor TEXT,
  allocated_cents BIGINT NOT NULL DEFAULT 0,
  committed_cents BIGINT NOT NULL DEFAULT 0,
  spent_cents BIGINT NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────
-- RISKS
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE risks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID NOT NULL REFERENCES launches(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  severity TEXT CHECK (severity IN ('low','med','high','critical')),
  likelihood TEXT CHECK (likelihood IN ('low','med','high')),
  mitigation TEXT,
  owner_id UUID REFERENCES users(id),
  status TEXT CHECK (status IN ('open','mitigating','closed')) DEFAULT 'open',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────
-- ACTIVITY / AUDIT LOG
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_id UUID REFERENCES launches(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  type TEXT NOT NULL,                     -- 'task.completed','gate.passed','asset.approved','launch.created', etc.
  payload JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_activities_launch_created ON activities(launch_id, created_at DESC);

-- ─────────────────────────────────────────────────────────────────
-- INTEGRATIONS (v2 expansion-ready)
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES organizations(id),
  provider TEXT CHECK (provider IN ('slack','salesforce','veeva_promomats','jira','smartsheet','ms_project','google_calendar','outlook')),
  config JSONB,                           -- tokens, channel IDs, project IDs
  status TEXT CHECK (status IN ('connected','disconnected','error')) DEFAULT 'disconnected',
  last_synced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────
-- NOTIFICATIONS
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  launch_id UUID REFERENCES launches(id),
  type TEXT,                              -- 'task_due','gate_pending','asset_review','mention'
  title TEXT,
  body TEXT,
  url TEXT,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Computed / view fields (for dashboards)

```sql
CREATE VIEW launch_health AS
SELECT
  l.id,
  l.name,
  l.status,
  l.target_launch_date,
  (l.target_launch_date - CURRENT_DATE) AS days_to_launch,
  COUNT(DISTINCT t.id) FILTER (WHERE t.status = 'complete') AS tasks_complete,
  COUNT(DISTINCT t.id) AS tasks_total,
  COALESCE(SUM(b.spent_cents), 0) AS budget_spent_cents,
  l.total_budget_cents,
  CASE WHEN l.total_budget_cents > 0
       THEN ROUND(100.0 * SUM(b.spent_cents) / l.total_budget_cents, 1)
       ELSE 0 END AS budget_burn_pct
FROM launches l
LEFT JOIN tasks t ON t.launch_id = l.id
LEFT JOIN budget_items b ON b.launch_id = l.id
GROUP BY l.id;
```
