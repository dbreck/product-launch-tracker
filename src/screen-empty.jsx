// Empty state — no launches yet
const ScreenEmpty = ({ onNew }) => {
  return (
    <div className="page fade-in" style={{ display: 'grid', placeItems: 'center', minHeight: 'calc(100vh - 56px)' }}>
      <div className="stack" style={{ alignItems: 'center', textAlign: 'center', maxWidth: 440 }}>
        {/* Minimal line illustration: rocket on a launch path */}
        <svg viewBox="0 0 200 200" className="empty-illus" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* concentric arcs */}
          <circle cx="100" cy="160" r="80" opacity="0.15" />
          <circle cx="100" cy="160" r="60" opacity="0.25" />
          <circle cx="100" cy="160" r="40" opacity="0.4" />
          {/* rocket */}
          <g transform="translate(100 80)">
            <path d="M0 -28 C 10 -20, 14 0, 14 18 L -14 18 C -14 0, -10 -20, 0 -28 Z" />
            <circle cx="0" cy="-6" r="5" fill="currentColor" opacity="0.15" />
            <circle cx="0" cy="-6" r="5" />
            <path d="M -14 8 L -22 22 L -14 18 Z" fill="currentColor" opacity="0.15" />
            <path d="M -14 8 L -22 22 L -14 18 Z" />
            <path d="M 14 8 L 22 22 L 14 18 Z" fill="currentColor" opacity="0.15" />
            <path d="M 14 8 L 22 22 L 14 18 Z" />
            <path d="M -6 18 L -4 28 M 0 18 L 0 30 M 6 18 L 4 28" opacity="0.6" />
          </g>
          {/* ground line */}
          <line x1="20" y1="160" x2="180" y2="160" opacity="0.3" />
          {/* small dots / sparkles */}
          <circle cx="40" cy="60" r="1.5" fill="currentColor" />
          <circle cx="160" cy="50" r="1.5" fill="currentColor" />
          <circle cx="170" cy="100" r="1.5" fill="currentColor" />
          <circle cx="30" cy="110" r="1.5" fill="currentColor" />
        </svg>

        <h2 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 8px' }}>
          No launches yet
        </h2>
        <p className="text-md text-2" style={{ margin: '0 0 24px', lineHeight: 1.6 }}>
          Create your first product launch to see it light up the dashboard. We'll guide you through the brief, generate positioning with AI, and set up the 5-phase gate model.
        </p>

        <div className="row" style={{ gap: 10 }}>
          <button className="btn primary" onClick={onNew}>
            <I.Plus size={14} />
            New launch
          </button>
          <button className="btn">
            <I.Upload size={13} />
            Import from Smartsheet
          </button>
        </div>

        <button className="btn ghost sm" style={{ marginTop: 16, color: 'var(--accent-700)' }}>
          View sample data <I.ArrowRight size={12} />
        </button>

        {/* Setup checklist */}
        <div className="card" style={{ padding: 18, marginTop: 40, width: '100%', textAlign: 'left' }}>
          <div className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            Workspace setup
          </div>
          <div className="grid" style={{ gap: 8 }}>
            {[
              { done: true, label: 'Connect your Slack workspace' },
              { done: true, label: 'Invite your launch team' },
              { done: false, label: 'Configure phase gate criteria' },
              { done: false, label: 'Connect Veeva PromoMats (optional)' },
            ].map((s, i) => (
              <div key={i} className="row" style={{ gap: 10 }}>
                {s.done
                  ? <I.CheckCircle size={14} style={{ color: 'var(--green)' }} />
                  : <I.CircleDashed size={14} className="muted" />}
                <span className="text-md" style={{ color: s.done ? 'var(--text-3)' : 'var(--text)', textDecoration: s.done ? 'line-through' : 'none' }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

window.ScreenEmpty = ScreenEmpty;
