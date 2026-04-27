// Portfolio Dashboard — the hero screen
const ScreenPortfolio = ({ onOpenLaunch, onNewLaunch }) => {
  const { LAUNCHES, AI_INSIGHTS, MILESTONES } = window.DATA;
  const { Pill, PhaseDots, Bar, KpiCard, Avatar, Sparkline } = window.UI;

  const sparkData = [12, 14, 13, 15, 14, 17, 16, 18, 17, 19, 18, 14];

  return (
    <div className="page fade-in">
      <div className="page-header row between">
        <div>
          <h1 className="page-title">Portfolio</h1>
          <p className="page-subtitle">Q2 FY26 — 14 active launches across 3 therapeutic areas</p>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn sm">
            <I.Filter size={13} />
            Filters
          </button>
          <button className="btn sm">
            FY26 Q2
            <I.ChevronDown size={13} />
          </button>
          <button className="btn sm">
            <I.Refresh size={13} />
            Refresh insights
          </button>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', marginBottom: 20 }}>
        <KpiCard label="Active Launches" value="14" sub="+2 this quarter" />
        <KpiCard label="On Track" value="9" dotColor="#10B981" sub="64% of portfolio" />
        <KpiCard label="At Risk" value="3" dotColor="#F59E0B" sub="2 need attention" />
        <KpiCard label="Off Track" value="2" dotColor="#EF4444" sub="Action required" />
        <div className="card" style={{ padding: 18 }}>
          <div className="text-xs muted fw-500" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>Total Spend</div>
          <div className="row between" style={{ marginTop: 10, alignItems: 'flex-end' }}>
            <div>
              <div className="text-3xl tnum fw-600 tight">$3.2M</div>
              <div className="text-xs muted" style={{ marginTop: 2 }}>of $5.1M allocated</div>
            </div>
            <Sparkline data={sparkData} color="#14B8A6" w={70} h={28} />
          </div>
          <div style={{ marginTop: 10 }}>
            <Bar value={3.2} max={5.1} tone="accent" height={4} width="100%" />
          </div>
        </div>
      </div>

      {/* Main 2-col layout */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 360px', gap: 20, alignItems: 'start' }}>
        {/* Heatmap table */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="row between" style={{ padding: '16px 20px 12px' }}>
            <div className="row" style={{ gap: 10 }}>
              <span className="card-title">Portfolio heatmap</span>
              <span className="text-xs muted">6 of 14 shown</span>
            </div>
            <div className="row" style={{ gap: 6 }}>
              <button className="btn xs">All phases</button>
              <button className="btn xs">All owners</button>
              <button className="btn xs ghost"><I.More size={12} /></button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: '32%' }}>Launch</th>
                <th style={{ width: '20%' }}>Phase</th>
                <th>Health</th>
                <th>Owner</th>
                <th style={{ textAlign: 'right' }}>Wks to launch</th>
                <th style={{ width: 140 }}>Budget burn</th>
              </tr>
            </thead>
            <tbody>
              {LAUNCHES.map(l => (
                <tr key={l.id} onClick={() => onOpenLaunch(l.id)}>
                  <td>
                    <div className="row" style={{ gap: 10 }}>
                      <span style={{ width: 6, height: 28, borderRadius: 3, background: l.color }} />
                      <div className="stack">
                        <span className="fw-600">{l.name}</span>
                        <span className="text-xs muted mono">{l.code} · Class {l.deviceClass}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="stack" style={{ gap: 4 }}>
                      <PhaseDots idx={l.phaseIdx} />
                      <span className="text-xs muted">{l.phase}</span>
                    </div>
                  </td>
                  <td>
                    <Pill tone={l.health}>{l.healthLabel}</Pill>
                  </td>
                  <td>
                    <Avatar initials={l.owner} color={l.color} size="sm" />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span className="tnum fw-600">{l.weeks < 0 ? `${l.weeks}` : l.weeks}</span>
                    <span className="text-xs muted"> {l.weeks < 0 ? 'wks ago' : 'wks'}</span>
                  </td>
                  <td>
                    <div className="row" style={{ gap: 8 }}>
                      <Bar value={l.burn} tone={l.burn > 90 ? 'red' : l.burn > 75 ? 'amber' : ''} width={70} />
                      <span className="text-xs tnum fw-600" style={{ width: 32 }}>{l.burn}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row between" style={{ padding: '12px 20px', borderTop: '1px solid var(--border-subtle)' }}>
            <span className="text-xs muted">Showing 6 of 14 launches</span>
            <button className="btn xs ghost">View all <I.ArrowRight size={11} /></button>
          </div>
        </div>

        {/* Right rail */}
        <div className="grid" style={{ gap: 16 }}>
          {/* AI Insights */}
          <div className="ai-surface card" style={{ padding: 18 }}>
            <div className="row between" style={{ marginBottom: 14 }}>
              <div className="row" style={{ gap: 8 }}>
                <I.Sparkles size={14} style={{ color: 'var(--accent)' }} />
                <span className="card-title">AI Insights</span>
              </div>
              <span className="ai-tag"><I.Bot size={10} /> Updated 12 min ago</span>
            </div>
            <div className="grid" style={{ gap: 10 }}>
              {AI_INSIGHTS.map((ai, i) => (
                <div
                  key={i}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 7,
                    padding: 12,
                    cursor: 'pointer',
                  }}
                  onClick={() => onOpenLaunch(ai.launchId)}
                >
                  <div className="row" style={{ gap: 8, alignItems: 'flex-start' }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: '50%',
                      background: ai.severity === 'red' ? 'var(--red-50)' : ai.severity === 'amber' ? 'var(--amber-50)' : 'var(--green-50)',
                      color: ai.severity === 'red' ? 'var(--red-700)' : ai.severity === 'amber' ? 'var(--amber-700)' : 'var(--green-700)',
                      display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 1,
                    }}>
                      {ai.severity === 'red' ? <I.AlertCircle size={11} /> : ai.severity === 'amber' ? <I.AlertTriangle size={11} /> : <I.TrendingUp size={11} />}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="text-md" style={{ lineHeight: 1.5 }}>
                        <span className="fw-600">{ai.launch}</span>{' '}
                        <span className="text-2">{ai.callout}</span>
                      </div>
                      <div className="row" style={{ marginTop: 8, gap: 8 }}>
                        <button className="btn xs">View launch <I.ArrowRight size={10} /></button>
                        <button className="btn xs ghost">Dismiss</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-xs muted" style={{ marginTop: 12, display: 'flex', gap: 6, alignItems: 'center' }}>
              <I.Bot size={11} />
              AI-generated. Review before acting.
            </div>
          </div>

          {/* Upcoming */}
          <div className="card" style={{ padding: 18 }}>
            <div className="row between" style={{ marginBottom: 14 }}>
              <span className="card-title">Upcoming · 30 days</span>
              <button className="btn xs ghost">View calendar</button>
            </div>
            <div className="grid" style={{ gap: 0 }}>
              {MILESTONES.map((m, i) => (
                <div
                  key={i}
                  className="row"
                  style={{ gap: 12, padding: '10px 0', borderBottom: i < MILESTONES.length - 1 ? '1px solid var(--border-subtle)' : 'none', cursor: 'pointer' }}
                  onClick={() => onOpenLaunch(m.launchId)}
                >
                  <div className="stack" style={{ width: 50, alignItems: 'flex-start' }}>
                    <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>{m.date.split(' ')[0]}</span>
                    <span className="text-lg fw-600 tnum tight" style={{ lineHeight: 1 }}>{m.date.split(' ')[1]}</span>
                  </div>
                  <div className="stack" style={{ flex: 1, minWidth: 0 }}>
                    <span className="text-md fw-600">{m.launch} {m.icon}</span>
                    <span className="text-xs text-2">{m.label}</span>
                  </div>
                  <I.ChevronRight size={14} className="muted" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.ScreenPortfolio = ScreenPortfolio;
