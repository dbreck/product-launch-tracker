// Launch Detail — Overview screen (Aetos Plating System)
const ScreenLaunchOverview = ({ onBack, onTab, tab = 'overview' }) => {
  const { LAUNCHES, ACTIVITY, RISKS, PHASES } = window.DATA;
  const { Pill, Avatar, Donut, Bar } = window.UI;
  const launch = LAUNCHES[0]; // Aetos

  const tabs = ['Overview', 'Timeline', 'Tasks', 'Assets', 'Budget', 'Risks', 'Stakeholders', 'Activity'];

  return (
    <div className="page fade-in">
      <button className="btn ghost sm" onClick={onBack} style={{ marginBottom: 14, padding: '0 8px 0 4px' }}>
        <I.ArrowLeft size={13} />
        Back to Portfolio
      </button>

      {/* Hero card */}
      <div className="card" style={{ padding: 24, marginBottom: 0 }}>
        <div className="row" style={{ gap: 24, alignItems: 'flex-start' }}>
          {/* Image */}
          <div className="img-placeholder" style={{ width: 140, height: 140, flexShrink: 0 }}>
            <div>
              <div style={{ fontSize: 22, color: 'var(--text-2)' }}>◇</div>
              <div style={{ marginTop: 6 }}>product render</div>
              <div style={{ marginTop: 2, fontSize: 9 }}>140 × 140</div>
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <div className="row between" style={{ alignItems: 'flex-start' }}>
              <div>
                <div className="row" style={{ gap: 10 }}>
                  <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>{launch.name}</h1>
                  <Pill tone={launch.health}>{launch.healthLabel}</Pill>
                </div>
                <div className="row" style={{ gap: 8, marginTop: 6, color: 'var(--text-2)', fontSize: 13 }}>
                  <span className="mono text-xs" style={{ background: 'var(--surface-2)', padding: '2px 6px', borderRadius: 4 }}>{launch.code}</span>
                  <span>·</span>
                  <span>Class {launch.deviceClass}</span>
                  <span>·</span>
                  <span>{launch.pathway}</span>
                  <span>·</span>
                  <span>{launch.therapeutic}</span>
                </div>
                <div className="row" style={{ gap: 10, marginTop: 14 }}>
                  <div className="row" style={{ gap: 6 }}>
                    <I.Calendar size={14} className="muted" />
                    <span className="text-md fw-600">Target launch · {launch.targetDate}</span>
                  </div>
                  <span className="pill blue"><I.Clock size={11} /> {launch.weeks} weeks</span>
                </div>
              </div>
              <div className="row" style={{ gap: 6 }}>
                <button className="btn sm"><I.Upload size={12} /> Share</button>
                <button className="btn sm">Status report</button>
                <button className="btn sm icon ghost"><I.More size={14} /></button>
              </div>
            </div>

            <hr className="hr" style={{ margin: '20px 0' }} />

            {/* Positioning */}
            <div className="ai-surface" style={{ padding: 18, borderRadius: 8 }}>
              <div className="row between" style={{ marginBottom: 8 }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Positioning</span>
                  <span className="ai-tag"><I.Bot size={10} /> AI draft</span>
                </div>
                <div className="row" style={{ gap: 6 }}>
                  <button className="btn xs ghost"><I.Edit size={11} /> Edit</button>
                  <button className="btn xs"><I.Refresh size={11} /> Regenerate</button>
                </div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text)', margin: '8px 0 14px', maxWidth: 760 }}>
                For orthopedic surgeons performing complex distal radius fractures, <strong>Aetos</strong> is the only variable-angle plating system engineered for sub-3mm cortical fixation in osteoporotic bone — combining anatomical pre-contouring with 0–15° angular freedom unmatched by Synthes VA-LCP.
              </p>
              <div className="row" style={{ gap: 10 }}>
                <div className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>One-liner</div>
                <div className="text-md fw-600" style={{ fontStyle: 'italic' }}>"Stronger fixation. Smaller footprint."</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginTop: 20 }}>
        {tabs.map(t => (
          <button
            key={t}
            className={`tab ${tab === t.toLowerCase() ? 'active' : ''}`}
            onClick={() => onTab(t.toLowerCase())}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Phase Progress Bar */}
      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <div className="row between" style={{ marginBottom: 22 }}>
          <span className="card-title">Phase Progress</span>
          <span className="text-xs muted">3 of 5 gates passed · launch in {launch.weeks} weeks</span>
        </div>
        <div style={{ position: 'relative', padding: '0 0 28px' }}>
          <div className="row" style={{ position: 'relative' }}>
            {PHASES.map((p, i) => {
              const state = i < 3 ? 'done' : i === 3 ? 'now' : 'future';
              return (
                <div key={p} style={{ flex: 1, position: 'relative' }}>
                  {/* connector line to next */}
                  {i < PHASES.length - 1 && (
                    <div style={{
                      position: 'absolute', top: 14, left: '50%', right: '-50%', height: 3,
                      background: i < 2 ? 'var(--brand)' : 'var(--surface-2)',
                      zIndex: 0,
                    }} />
                  )}
                  {/* gate diamond between */}
                  {i < PHASES.length - 1 && (
                    <div style={{
                      position: 'absolute', top: 8, left: 'calc(100% - 7px)', zIndex: 2,
                      transform: 'rotate(45deg)', width: 14, height: 14,
                      background: i < 2 ? 'var(--brand)' : 'var(--surface)',
                      border: `2px solid ${i < 2 ? 'var(--brand)' : 'var(--text-3)'}`,
                      borderRadius: 2,
                      display: 'grid', placeItems: 'center',
                    }}>
                      {i < 2 && <I.Check size={7} style={{ color: 'white', transform: 'rotate(-45deg)' }} />}
                    </div>
                  )}
                  {/* phase node */}
                  <div className="stack" style={{ alignItems: 'center', position: 'relative', zIndex: 1 }}>
                    <div style={{
                      width: 30, height: 30, borderRadius: '50%',
                      background: state === 'done' ? 'var(--brand)' : state === 'now' ? 'var(--accent)' : 'var(--surface)',
                      border: `2px solid ${state === 'done' ? 'var(--brand)' : state === 'now' ? 'var(--accent)' : 'var(--border)'}`,
                      boxShadow: state === 'now' ? '0 0 0 5px rgba(20,184,166,0.18)' : 'none',
                      color: 'white', display: 'grid', placeItems: 'center',
                      fontSize: 12, fontWeight: 700,
                    }}>
                      {state === 'done' ? <I.Check size={14} /> : state === 'now' ? i + 1 : <span style={{ color: 'var(--text-3)' }}>{i + 1}</span>}
                    </div>
                    <div className="text-md fw-600" style={{ marginTop: 10 }}>{p}</div>
                    <div className="text-xs muted" style={{ marginTop: 2 }}>
                      {state === 'done' ? '✓ Complete' : state === 'now' ? 'In progress' : 'Pending'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3-up stat cards */}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 20 }}>
        {/* Tasks */}
        <div className="card" style={{ padding: 20 }}>
          <div className="row between" style={{ marginBottom: 16 }}>
            <span className="card-title">Tasks</span>
            <button className="btn xs ghost">Open <I.ArrowRight size={10} /></button>
          </div>
          <div className="row" style={{ gap: 16 }}>
            <div style={{ position: 'relative', width: 64, height: 64 }}>
              <Donut value={24} total={38} color="var(--brand)" />
              <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                <span className="tnum fw-700 text-md">63%</span>
              </div>
            </div>
            <div className="stack" style={{ gap: 4 }}>
              <div className="text-3xl tnum fw-600 tight"><span>24</span><span className="muted"> / 38</span></div>
              <div className="text-xs muted">complete · 3 overdue</div>
            </div>
          </div>
        </div>

        {/* Budget */}
        <div className="card" style={{ padding: 20 }}>
          <div className="row between" style={{ marginBottom: 16 }}>
            <span className="card-title">Budget</span>
            <Pill tone="amber" dot={false}>62% burn</Pill>
          </div>
          <div className="text-3xl tnum fw-600 tight" style={{ marginBottom: 6 }}>
            $186K<span className="muted text-xl"> / $300K</span>
          </div>
          <Bar value={62} tone="amber" width="100%" height={6} />
          <div className="row between" style={{ marginTop: 10 }}>
            <span className="text-xs muted">Spent</span>
            <span className="text-xs muted">$114K remaining</span>
          </div>
        </div>

        {/* Asset readiness */}
        <div className="card" style={{ padding: 20 }}>
          <div className="row between" style={{ marginBottom: 16 }}>
            <span className="card-title">Asset Readiness</span>
            <span className="text-xs muted">12 / 18 approved</span>
          </div>
          <div style={{ width: '100%', height: 6, borderRadius: 99, overflow: 'hidden', display: 'flex', background: 'var(--surface-2)' }}>
            <div style={{ width: '67%', background: 'var(--green)' }} />
            <div style={{ width: '17%', background: 'var(--amber)' }} />
            <div style={{ width: '11%', background: 'var(--blue)' }} />
          </div>
          <div className="row between" style={{ marginTop: 10, gap: 12 }}>
            <span className="row text-xs"><span style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--green)', marginRight: 6 }} />Approved 12</span>
            <span className="row text-xs"><span style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--amber)', marginRight: 6 }} />In review 3</span>
            <span className="row text-xs"><span style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--blue)', marginRight: 6 }} />Planned 3</span>
          </div>
        </div>
      </div>

      {/* Risks & Activity */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card" style={{ padding: 20 }}>
          <div className="row between" style={{ marginBottom: 14 }}>
            <span className="card-title">Risks & Issues</span>
            <span className="text-xs muted">2 open</span>
          </div>
          <div className="grid" style={{ gap: 10 }}>
            {RISKS.map((r, i) => (
              <div key={i} className="row" style={{ gap: 12, padding: 12, background: r.severity === 'red' ? 'var(--red-50)' : 'var(--amber-50)', border: `1px solid ${r.severity === 'red' ? 'var(--red-200)' : 'var(--amber-200)'}`, borderRadius: 7 }}>
                <span style={{ marginTop: 1, color: r.severity === 'red' ? 'var(--red)' : 'var(--amber)' }}>
                  {r.severity === 'red' ? <I.AlertCircle size={15} /> : <I.AlertTriangle size={15} />}
                </span>
                <div style={{ flex: 1 }}>
                  <div className="text-md fw-600">{r.text}</div>
                  <div className="row" style={{ gap: 6, marginTop: 6 }}>
                    <Avatar initials={r.avatar} color={r.color} size="sm" />
                    <span className="text-xs text-2">@{r.owner.toLowerCase()}</span>
                  </div>
                </div>
                <button className="btn xs">Resolve</button>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div className="row between" style={{ marginBottom: 14 }}>
            <span className="card-title">Recent Activity</span>
            <button className="btn xs ghost">View all</button>
          </div>
          <div className="grid" style={{ gap: 0 }}>
            {ACTIVITY.map((a, i) => (
              <div key={i} className="row" style={{ gap: 12, padding: '10px 0', borderBottom: i < ACTIVITY.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                <Avatar initials={a.avatar} color={a.color} size="sm" />
                <div className="stack" style={{ flex: 1, minWidth: 0 }}>
                  <div className="text-md"><span className="fw-600">{a.who}</span> <span className="text-2">{a.action}</span></div>
                  <div className="text-xs muted">{a.when}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

window.ScreenLaunchOverview = ScreenLaunchOverview;
