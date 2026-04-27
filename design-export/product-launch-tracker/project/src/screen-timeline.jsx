// Timeline / Gantt screen for Aetos
const ScreenTimeline = ({ onBack, onTab, tab = 'timeline' }) => {
  const { LAUNCHES, PHASES, GANTT_TASKS, GATES, TODAY_WEEK } = window.DATA;
  const { Pill } = window.UI;
  const launch = LAUNCHES[0];

  const tabs = ['Overview', 'Timeline', 'Tasks', 'Assets', 'Budget', 'Risks', 'Stakeholders', 'Activity'];
  const totalWeeks = 52;
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

  const cats = [
    { name: 'Marketing', color: '#14B8A6' },
    { name: 'Creative', color: '#8B5CF6' },
    { name: 'Sales Enablement', color: '#3B82F6' },
    { name: 'Regulatory', color: '#F59E0B' },
  ];

  const [activeCats, setActiveCats] = React.useState(new Set(cats.map(c => c.name)));
  const [zoom, setZoom] = React.useState('Month');

  const toggleCat = (name) => {
    const next = new Set(activeCats);
    if (next.has(name)) next.delete(name); else next.add(name);
    setActiveCats(next);
  };

  return (
    <div className="page fade-in" style={{ maxWidth: 1500 }}>
      <button className="btn ghost sm" onClick={onBack} style={{ marginBottom: 14, padding: '0 8px 0 4px' }}>
        <I.ArrowLeft size={13} /> Back to Portfolio
      </button>

      {/* Compact hero */}
      <div className="card" style={{ padding: 18, marginBottom: 0 }}>
        <div className="row between">
          <div className="row" style={{ gap: 14 }}>
            <div className="img-placeholder" style={{ width: 52, height: 52, fontSize: 9 }}>
              <span>◇</span>
            </div>
            <div>
              <div className="row" style={{ gap: 8 }}>
                <span className="text-lg fw-600 tight">{launch.name}</span>
                <Pill tone={launch.health}>{launch.healthLabel}</Pill>
              </div>
              <div className="text-xs muted" style={{ marginTop: 3 }}>
                <span className="mono">{launch.code}</span> · Class {launch.deviceClass} · Target {launch.targetDate}
              </div>
            </div>
          </div>
          <div className="row" style={{ gap: 6 }}>
            <button className="btn sm">Status report</button>
            <button className="btn sm icon ghost"><I.More size={14} /></button>
          </div>
        </div>
      </div>

      <div className="tabs" style={{ marginTop: 20 }}>
        {tabs.map(t => (
          <button key={t} className={`tab ${tab === t.toLowerCase() ? 'active' : ''}`} onClick={() => onTab(t.toLowerCase())}>
            {t}
          </button>
        ))}
      </div>

      {/* Filter bar */}
      <div className="card" style={{ padding: 14, marginBottom: 16 }}>
        <div className="row between">
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: 4 }}>Filter</span>
            {cats.map(c => {
              const on = activeCats.has(c.name);
              return (
                <button
                  key={c.name}
                  onClick={() => toggleCat(c.name)}
                  className="btn xs"
                  style={{
                    borderColor: on ? c.color : 'var(--border)',
                    background: on ? `${c.color}10` : 'var(--surface)',
                    color: on ? c.color : 'var(--text-2)',
                  }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: c.color, marginRight: 4 }} />
                  {c.name}
                  {on && <I.Check size={11} style={{ marginLeft: 4 }} />}
                </button>
              );
            })}
          </div>
          <div className="row" style={{ gap: 6 }}>
            <span className="text-xs muted">Zoom</span>
            <div className="row" style={{ background: 'var(--surface-2)', borderRadius: 6, padding: 2 }}>
              {['Week', 'Month', 'Quarter'].map(z => (
                <button
                  key={z}
                  onClick={() => setZoom(z)}
                  className="btn xs ghost"
                  style={{
                    background: zoom === z ? 'var(--surface)' : 'transparent',
                    boxShadow: zoom === z ? 'var(--shadow-sm)' : 'none',
                    fontWeight: zoom === z ? 600 : 500,
                  }}
                >{z}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gantt */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Header timeline */}
        <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', borderBottom: '1px solid var(--border)' }}>
          <div style={{ padding: '12px 12px', borderRight: '1px solid var(--border)', background: 'var(--surface-2)' }}>
            <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Phase</span>
          </div>
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)' }}>
            {months.map((m, i) => (
              <div key={i} style={{ padding: '12px 8px', borderRight: i < 11 ? '1px solid var(--border-subtle)' : 'none', textAlign: 'left' }}>
                <span className="text-xs muted fw-600">{m} {i < 3 ? "'25" : "'26"}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ position: 'relative' }}>
          {/* Today line overlay */}
          <div style={{
            position: 'absolute',
            left: `calc(160px + ${(TODAY_WEEK / totalWeeks) * 100}% * (100% - 160px) / 100%)`,
            top: 0, bottom: 0, width: 2, background: 'var(--red)', zIndex: 5,
            pointerEvents: 'none',
          }} />
          {/* simpler today line via percent of right column */}
          <div style={{
            position: 'absolute',
            left: 160, right: 0, top: 0, bottom: 0,
            pointerEvents: 'none',
            zIndex: 5,
          }}>
            <div style={{
              position: 'absolute',
              left: `${(TODAY_WEEK / totalWeeks) * 100}%`,
              top: 0, bottom: 0, width: 2, background: 'var(--red)',
            }}>
              <div style={{
                position: 'absolute', top: -8, left: -22, background: 'var(--red)', color: 'white',
                fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 4,
                whiteSpace: 'nowrap',
              }}>Apr 27</div>
            </div>
          </div>

          {PHASES.map((phase, pi) => {
            const tasks = (GANTT_TASKS[phase] || []).filter(t => activeCats.has(t.cat));
            const lanes = []; // simple lane packing
            tasks.forEach(t => {
              let placed = false;
              for (const lane of lanes) {
                if (lane[lane.length - 1].end <= t.start) { lane.push(t); placed = true; break; }
              }
              if (!placed) lanes.push([t]);
            });
            const rowH = Math.max(56, lanes.length * 30 + 16);

            return (
              <div key={phase} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{
                  padding: '14px 12px', borderRight: '1px solid var(--border)',
                  background: pi === 3 ? 'var(--accent-50)' : 'var(--surface-2)',
                  display: 'flex', alignItems: 'center', minHeight: rowH,
                }}>
                  <div className="stack">
                    <span className="text-md fw-600">{phase}</span>
                    <span className="text-xs muted">{tasks.length} task{tasks.length !== 1 ? 's' : ''}</span>
                  </div>
                </div>
                <div style={{
                  position: 'relative',
                  minHeight: rowH,
                  background: `repeating-linear-gradient(90deg, transparent 0, transparent calc((100% / 12) - 1px), var(--border-subtle) calc((100% / 12) - 1px), var(--border-subtle) calc(100% / 12))`,
                  padding: '8px 0',
                }}>
                  {lanes.map((lane, li) => lane.map((t, ti) => (
                    <div
                      key={`${li}-${ti}`}
                      className="gantt-bar"
                      style={{
                        left: `${(t.start / totalWeeks) * 100}%`,
                        width: `${((t.end - t.start) / totalWeeks) * 100}%`,
                        top: 8 + li * 30,
                        background: t.color,
                        boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
                      }}
                      title={`${t.name} · ${t.cat}`}
                    >
                      {t.name}
                    </div>
                  )))}
                </div>
              </div>
            );
          })}

          {/* Gates row at bottom */}
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', borderTop: '1px solid var(--border)' }}>
            <div style={{ padding: '12px', background: 'var(--surface-2)', borderRight: '1px solid var(--border)' }}>
              <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Gates</span>
            </div>
            <div style={{ position: 'relative', minHeight: 44, padding: '12px 0' }}>
              {GATES.map((w, i) => {
                const passed = w < TODAY_WEEK;
                return (
                  <div key={i} style={{ position: 'absolute', left: `${(w / totalWeeks) * 100}%`, top: 8, transform: 'translateX(-50%)' }}>
                    <div style={{
                      width: 18, height: 18, transform: 'rotate(45deg)',
                      background: passed ? 'var(--brand)' : 'var(--surface)',
                      border: `2px solid ${passed ? 'var(--brand)' : 'var(--text-3)'}`,
                      borderRadius: 2,
                      display: 'grid', placeItems: 'center',
                    }}>
                      {passed && <I.Check size={9} style={{ color: 'white', transform: 'rotate(-45deg)' }} />}
                    </div>
                    <div className="text-xs muted" style={{ marginTop: 6, transform: 'translateX(-50%)', position: 'absolute', left: '50%', whiteSpace: 'nowrap' }}>
                      Gate {i + 1}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="row" style={{ gap: 18, marginTop: 16, flexWrap: 'wrap' }}>
        {cats.map(c => (
          <span key={c.name} className="row text-xs">
            <span style={{ width: 10, height: 10, borderRadius: 2, background: c.color, marginRight: 6 }} />
            {c.name}
          </span>
        ))}
        <span className="row text-xs">
          <span style={{ width: 12, height: 12, transform: 'rotate(45deg)', background: 'var(--brand)', borderRadius: 1, marginRight: 6 }} />
          Phase gate
        </span>
        <span className="row text-xs">
          <span style={{ width: 2, height: 12, background: 'var(--red)', marginRight: 8 }} />
          Today
        </span>
      </div>
    </div>
  );
};

window.ScreenTimeline = ScreenTimeline;
