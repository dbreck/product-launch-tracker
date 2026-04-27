// Reusable visual components

const Avatar = ({ initials, color = '#14B8A6', size = 'md', title }) => (
  <div
    className={`avatar av-${size}`}
    title={title}
    style={{ background: `linear-gradient(135deg, ${color}, ${shade(color, -20)})` }}
  >
    {initials}
  </div>
);

function shade(hex, p) {
  const num = parseInt(hex.replace('#', ''), 16);
  let r = (num >> 16) + p; let g = ((num >> 8) & 0xff) + p; let b = (num & 0xff) + p;
  r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

const Pill = ({ tone = 'green', children, dot = true, icon = null }) => (
  <span className={`pill ${tone}`}>
    {icon}
    {dot && !icon && <span className="dot" />}
    {children}
  </span>
);

const PhaseDots = ({ idx, total = 5, withName, phase }) => (
  <span className="row" style={{ gap: 8 }}>
    <span className="phase-dots">
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={`pd ${i < idx ? 'done' : i === idx ? 'now' : 'future'}`} />
      ))}
    </span>
    {withName && <span className="phase-name">{phase}</span>}
  </span>
);

const Bar = ({ value, max = 100, tone = 'brand', height = 5, width = 100 }) => {
  const pct = Math.min(100, (value / max) * 100);
  const tonecls = tone === 'red' || pct > 90 ? 'red' : tone === 'amber' || pct > 75 ? 'amber' : tone === 'green' ? 'green' : tone === 'accent' ? 'accent' : '';
  return (
    <div className="bar-track" style={{ width, height }}>
      <div className={`bar-fill ${tonecls}`} style={{ width: `${pct}%` }} />
    </div>
  );
};

const KpiCard = ({ label, value, sub, dotColor, accent }) => (
  <div className="card" style={{ padding: 18 }}>
    <div className="row between" style={{ alignItems: 'flex-start' }}>
      <div className="text-xs muted fw-500" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </div>
      {dotColor && <span style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor, boxShadow: `0 0 0 3px ${dotColor}25` }} />}
    </div>
    <div className="text-3xl tnum fw-600 tight" style={{ marginTop: 10, color: accent || 'var(--text)' }}>
      {value}
    </div>
    {sub && <div className="text-xs muted" style={{ marginTop: 4 }}>{sub}</div>}
  </div>
);

const Donut = ({ value, total, size = 56, stroke = 7, color = 'var(--brand)' }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (value / total) * c;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={off}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
};

const Sparkline = ({ data, color = 'var(--accent)', w = 80, h = 24 }) => {
  const max = Math.max(...data); const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(' ');
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <polyline fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={pts} />
    </svg>
  );
};

const Sidebar = ({ active, setActive }) => {
  const items = [
    { key: 'portfolio', label: 'Portfolio', icon: <I.Grid size={16} /> },
    { key: 'launches', label: 'Launches', icon: <I.Rocket size={16} />, badge: 14 },
    { key: 'calendar', label: 'Calendar', icon: <I.Calendar size={16} /> },
    { key: 'assets', label: 'Assets', icon: <I.Folder size={16} /> },
    { key: 'reports', label: 'Reports', icon: <I.Chart size={16} /> },
    { key: 'inbox', label: 'Inbox', icon: <I.Inbox size={16} />, badge: 3 },
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="org-logo">M</div>
        <div className="stack">
          <div className="org-name">Meridian Medical</div>
          <div className="org-plan">Growth · 24 users</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section-label">Workspace</div>
        {items.map(it => (
          <button
            key={it.key}
            className={`nav-item ${active === it.key ? 'active' : ''}`}
            onClick={() => setActive(it.key)}
          >
            <span className="ico">{it.icon}</span>
            {it.label}
            {it.badge && <span className="badge">{it.badge}</span>}
          </button>
        ))}
        <div className="nav-section-label">Admin</div>
        <button className="nav-item" onClick={() => setActive('empty')}>
          <span className="ico"><I.Layers size={16} /></span>
          First-run demo
        </button>
        <button className="nav-item">
          <span className="ico"><I.Settings size={16} /></span>
          Settings
        </button>
      </nav>
      <div className="sidebar-footer">
        <Avatar initials="DA" color="#3B82F6" size="md" />
        <div className="stack" style={{ flex: 1, minWidth: 0 }}>
          <div className="text-md fw-600" style={{ lineHeight: 1.2 }}>Danny Ayers</div>
          <div className="text-xs muted">VP Marketing</div>
        </div>
        <button className="btn ghost icon" title="Account">
          <I.More size={14} />
        </button>
      </div>
    </aside>
  );
};

const Topbar = ({ title, crumb, onNew }) => (
  <header className="topbar">
    <div className="row" style={{ gap: 8 }}>
      {crumb && <><span className="topbar-crumb">{crumb}</span><span className="topbar-crumb">/</span></>}
      <span className="topbar-title">{title}</span>
    </div>
    <div className="topbar-search">
      <I.Search size={14} className="ico-search" />
      <input placeholder="Search launches, tasks, assets…" />
      <span className="kbd">⌘K</span>
    </div>
    <div className="topbar-actions">
      <button className="btn icon ghost" style={{ position: 'relative' }} title="Notifications">
        <I.Bell size={15} />
        <span className="notif-dot" />
      </button>
      <button className="btn primary" onClick={onNew}>
        <I.Plus size={14} />
        New launch
      </button>
    </div>
  </header>
);

window.UI = { Avatar, Pill, PhaseDots, Bar, KpiCard, Donut, Sparkline, Sidebar, Topbar, shade };
