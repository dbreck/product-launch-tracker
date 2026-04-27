// Calendar — May 2026 cross-launch view
const ScreenCalendar = () => {
  const { CAL_EVENTS, LAUNCHES } = window.DATA;
  const { Avatar } = window.UI;

  const [active, setActive] = React.useState(new Set(LAUNCHES.map(l => l.id)));
  const toggle = (id) => {
    const next = new Set(active);
    if (next.has(id)) next.delete(id); else next.add(id);
    setActive(next);
  };

  // May 2026: starts Friday May 1. Show full grid Apr 26 (Sun) → Jun 6 (Sat) = 6 weeks
  const days = [];
  // start at Sun Apr 26 (offset: -5 from May 1 which is Friday)
  for (let i = -4; i <= 36; i++) {
    days.push(i);
  }
  const startDay = -4; // Sun Apr 26
  const today = 27 - 30; // we treat "today" as Apr 27, so offset -3 from May 1... show prev month
  // Simpler: render days numbered as actual day-of-month, with bool isMay

  const cells = [];
  const startOffset = 4; // May 1 is on Friday (col 5). So 4 padding cells before.
  // padding: Apr 26..Apr 30
  for (let i = 0; i < startOffset; i++) {
    cells.push({ day: 26 + i, other: true, month: 'Apr' });
  }
  for (let d = 1; d <= 31; d++) cells.push({ day: d, other: false, month: 'May' });
  // trailing fill to 42
  let n = 1;
  while (cells.length < 42) cells.push({ day: n++, other: true, month: 'Jun' });

  const launchById = Object.fromEntries(LAUNCHES.map(l => [l.id, l]));
  const launchByName = Object.fromEntries(LAUNCHES.map(l => [l.name.split(' ')[0], l]));

  return (
    <div className="page fade-in">
      <div className="page-header row between">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-subtitle">May 2026 — every milestone across the portfolio</p>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn sm">Today</button>
          <div className="row" style={{ background: 'var(--surface-2)', borderRadius: 6, padding: 2 }}>
            {['Month', 'Quarter', 'Year'].map((z, i) => (
              <button
                key={z}
                className="btn xs ghost"
                style={{
                  background: i === 0 ? 'var(--surface)' : 'transparent',
                  boxShadow: i === 0 ? 'var(--shadow-sm)' : 'none',
                  fontWeight: i === 0 ? 600 : 500,
                }}
              >{z}</button>
            ))}
          </div>
          <div className="row" style={{ gap: 4 }}>
            <button className="btn icon sm"><I.ChevronLeft size={14} /></button>
            <button className="btn sm" style={{ minWidth: 110, justifyContent: 'center' }}>May 2026</button>
            <button className="btn icon sm"><I.ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '240px 1fr', gap: 20, alignItems: 'start' }}>
        {/* Filters sidebar */}
        <div className="card" style={{ padding: 18 }}>
          <div className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            Launches
          </div>
          <div className="grid" style={{ gap: 4 }}>
            {LAUNCHES.map(l => {
              const on = active.has(l.id);
              return (
                <label key={l.id} className="row" style={{ gap: 8, padding: '6px 8px', borderRadius: 6, cursor: 'pointer', background: on ? 'var(--surface-2)' : 'transparent' }}>
                  <span style={{
                    width: 14, height: 14, borderRadius: 4,
                    background: on ? l.color : 'var(--surface)',
                    border: `1.5px solid ${on ? l.color : 'var(--border)'}`,
                    display: 'grid', placeItems: 'center', flexShrink: 0,
                  }}>
                    {on && <I.Check size={9} style={{ color: 'white' }} />}
                  </span>
                  <input type="checkbox" checked={on} onChange={() => toggle(l.id)} style={{ display: 'none' }} />
                  <span className="text-md fw-500" style={{ flex: 1 }}>{l.name.split(' ').slice(0, 2).join(' ')}</span>
                  <span className="text-xs muted">{l.weeks > 0 ? `${l.weeks}w` : '✓'}</span>
                </label>
              );
            })}
          </div>

          <hr className="hr" style={{ margin: '16px 0' }} />

          <div className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            Categories
          </div>
          <div className="grid" style={{ gap: 4 }}>
            {['Marketing', 'Creative', 'Sales Enablement', 'Regulatory', 'KOL Events'].map(c => (
              <label key={c} className="row" style={{ gap: 8, padding: '6px 8px', borderRadius: 6, cursor: 'pointer' }}>
                <span style={{ width: 14, height: 14, borderRadius: 4, background: 'var(--brand)', border: '1.5px solid var(--brand)', display: 'grid', placeItems: 'center' }}>
                  <I.Check size={9} style={{ color: 'white' }} />
                </span>
                <span className="text-md fw-500">{c}</span>
              </label>
            ))}
          </div>

          <hr className="hr" style={{ margin: '16px 0' }} />

          <div className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            Milestone type
          </div>
          <div className="grid" style={{ gap: 4 }}>
            {[
              { l: 'Phase gates', i: <I.Diamond size={11} /> },
              { l: 'Launch dates', i: '🚀' },
              { l: 'Task due', i: <I.CheckCircle size={11} /> },
              { l: 'KOL events', i: <I.Users size={11} /> },
            ].map(t => (
              <label key={t.l} className="row" style={{ gap: 8, padding: '6px 8px', borderRadius: 6, cursor: 'pointer' }}>
                <span className="muted" style={{ width: 14, display: 'grid', placeItems: 'center' }}>{t.i}</span>
                <span className="text-md fw-500">{t.l}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Calendar grid */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="cal-grid">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="cal-head">{d}</div>
            ))}
            {cells.map((c, i) => {
              const isToday = !c.other && c.day === 27 && c.month === 'May' ? false : false; // today is Apr 27 so highlight in padding
              const showToday = c.other && c.month === 'Apr' && c.day === 27;
              const events = !c.other ? (CAL_EVENTS[c.day] || []) : [];
              const filtered = events.filter(e => {
                const launch = launchByName[e.launch];
                return !launch || active.has(launch.id);
              });
              return (
                <div key={i} className={`cal-cell ${c.other ? 'other' : ''} ${showToday ? 'today' : ''}`}>
                  <div className="row between">
                    <div className={showToday ? 'cal-day' : 'cal-day'} style={showToday ? { background: 'var(--brand)', color: 'white' } : {}}>{c.day}</div>
                    {!c.other && c.day === 1 && <span className="text-xs muted fw-600">May</span>}
                  </div>
                  {filtered.map((e, ei) => (
                    <div
                      key={ei}
                      className="cal-event"
                      style={{
                        borderLeftColor: e.color,
                        background: e.big ? `${e.color}18` : 'var(--surface-2)',
                        color: e.big ? e.color : 'var(--text)',
                        fontWeight: e.big ? 700 : 500,
                      }}
                      title={`${e.launch} — ${e.label}`}
                    >
                      {e.icon || ''} <span style={{ fontWeight: 700 }}>{e.launch}</span> {e.label}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

window.ScreenCalendar = ScreenCalendar;
