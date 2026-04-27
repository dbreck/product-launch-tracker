// New Launch Wizard — Step 3 (AI Positioning Results)
const ScreenWizard = ({ onClose, onCreate }) => {
  const [selected, setSelected] = React.useState(0);
  const [oneliner, setOneliner] = React.useState(0);
  const [regenerating, setRegenerating] = React.useState(false);

  const steps = ['Basics', 'Brief', 'Positioning', 'Phases', 'Stakeholders'];

  const candidates = [
    {
      text: <>For orthopedic surgeons performing complex distal radius fractures, <strong>Aetos</strong> is the only variable-angle plating system engineered for sub-3mm cortical fixation in osteoporotic bone — combining anatomical pre-contouring with 0–15° angular freedom unmatched by Synthes VA-LCP.</>,
      why: 'Leads with target user, plants the flag on profile + angular freedom, names the competitive gap.',
    },
    {
      text: <><strong>Aetos</strong> delivers the lowest-profile variable-angle distal radius plate available — engineered for the osteoporotic bone where conventional locking systems fail.</>,
      why: 'Compact and benefit-led. Strong for a tagline-driven hero, lighter on competitive contrast.',
    },
    {
      text: <>When fixation matters most and bone quality is least forgiving, <strong>Aetos</strong> is the variable-angle system orthopedic surgeons reach for — pre-contoured, low-profile, and engineered for the geometry of real-world distal radius fractures.</>,
      why: 'Emotional opener. Best for trade-show or video. Less differentiation language up front.',
    },
  ];

  const oneliners = [
    'Stronger fixation. Smaller footprint.',
    'Variable angle. Vanishing profile.',
    "Built for the bone you're given.",
  ];

  const regen = () => {
    setRegenerating(true);
    setTimeout(() => setRegenerating(false), 1400);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(15,23,42,0.55)',
      backdropFilter: 'blur(4px)',
      zIndex: 100,
      display: 'grid', placeItems: 'center',
      padding: 32,
    }}>
      <div className="card ai-surface" style={{
        width: 'min(960px, 100%)',
        maxHeight: 'calc(100vh - 64px)',
        overflowY: 'auto',
        padding: 0,
        boxShadow: '0 24px 48px rgba(0,0,0,0.18)',
      }}>
        {/* Header */}
        <div style={{ padding: '24px 28px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="row between">
            <div>
              <span className="ai-tag"><I.Bot size={10} /> Step 3 of 5 — AI-Generated Positioning</span>
              <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em', margin: '10px 0 4px' }}>
                Pick a positioning candidate
              </h2>
              <p className="text-md text-2" style={{ margin: 0 }}>
                Based on your brief, here are three positioning candidates. Pick one, edit it, or regenerate.
              </p>
            </div>
            <button className="btn icon ghost" onClick={onClose}><I.X size={14} /></button>
          </div>

          {/* Step indicator */}
          <div className="step-dots" style={{ marginTop: 18 }}>
            {steps.map((s, i) => (
              <React.Fragment key={s}>
                <div className="row" style={{ gap: 8 }}>
                  <div className={`step-dot ${i < 2 ? 'done' : i === 2 ? 'active' : ''}`}>
                    {i < 2 ? <I.Check size={11} /> : i + 1}
                  </div>
                  <span className="text-xs fw-600" style={{ color: i === 2 ? 'var(--text)' : i < 2 ? 'var(--text-2)' : 'var(--text-3)' }}>{s}</span>
                </div>
                {i < steps.length - 1 && <span className={`step-line ${i < 2 ? 'done' : ''}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '24px 28px' }}>
          {regenerating && (
            <div className="row" style={{ gap: 10, padding: 14, background: 'var(--accent-50)', borderRadius: 8, marginBottom: 20 }}>
              <div style={{
                width: 18, height: 18, border: '2px solid var(--accent)', borderTopColor: 'transparent',
                borderRadius: '50%', animation: 'spin 0.8s linear infinite',
              }} />
              <span className="text-md fw-600" style={{ color: 'var(--accent-700)' }}>Generating new candidates…</span>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          <div className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
            Positioning candidates · 3
          </div>

          <div className="grid" style={{ gap: 12 }}>
            {candidates.map((c, i) => {
              const isSel = selected === i;
              return (
                <div
                  key={i}
                  onClick={() => setSelected(i)}
                  style={{
                    background: 'var(--surface)',
                    border: `2px solid ${isSel ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 10,
                    padding: 18,
                    cursor: 'pointer',
                    transition: '120ms',
                    boxShadow: isSel ? '0 0 0 4px rgba(20,184,166,0.12)' : 'none',
                  }}
                >
                  <div className="row between" style={{ marginBottom: 10 }}>
                    <div className="row" style={{ gap: 8 }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: '50%',
                        border: `2px solid ${isSel ? 'var(--accent)' : 'var(--border)'}`,
                        background: isSel ? 'var(--accent)' : 'var(--surface)',
                        display: 'grid', placeItems: 'center',
                      }}>
                        {isSel && <I.Check size={10} style={{ color: 'white' }} />}
                      </div>
                      <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Candidate {i + 1}
                      </span>
                      {isSel && <span className="ai-tag" style={{ background: 'var(--accent)', color: 'white', borderColor: 'var(--accent)' }}>Selected</span>}
                    </div>
                    <div className="row" style={{ gap: 6 }} onClick={e => e.stopPropagation()}>
                      <button className="btn xs ghost"><I.Edit size={11} /> Edit</button>
                      <button className="btn xs ghost" onClick={regen}><I.Refresh size={11} /></button>
                    </div>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.7, margin: '4px 0 12px', color: 'var(--text)' }}>
                    {c.text}
                  </p>
                  <div className="row" style={{ gap: 8, padding: '8px 12px', background: 'var(--surface-2)', borderRadius: 6 }}>
                    <I.Sparkles size={12} style={{ color: 'var(--purple)', flexShrink: 0, marginTop: 2 }} />
                    <span className="text-xs text-2" style={{ fontStyle: 'italic' }}>
                      <span className="fw-600">Why this works:</span> {c.why}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* One-liners */}
          <div style={{ marginTop: 28 }}>
            <div className="row between" style={{ marginBottom: 12 }}>
              <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>One-liner candidates</span>
              <button className="btn xs ghost"><I.Refresh size={11} /> Regenerate</button>
            </div>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              {oneliners.map((o, i) => {
                const sel = oneliner === i;
                return (
                  <button
                    key={i}
                    onClick={() => setOneliner(i)}
                    className="btn"
                    style={{
                      borderColor: sel ? 'var(--accent)' : 'var(--border)',
                      background: sel ? 'var(--accent-50)' : 'var(--surface)',
                      color: sel ? 'var(--accent-700)' : 'var(--text)',
                      fontWeight: sel ? 600 : 500,
                      fontStyle: 'italic',
                    }}
                  >
                    {sel && <I.Check size={12} />}
                    "{o}"
                  </button>
                );
              })}
            </div>
          </div>

          {/* Value prop */}
          <div style={{ marginTop: 28 }}>
            <div className="row between" style={{ marginBottom: 12 }}>
              <span className="text-xs muted fw-600" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Value proposition draft</span>
              <button className="btn xs ghost"><I.Edit size={11} /> Edit</button>
            </div>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
              <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                Aetos delivers the strongest fixation available in osteoporotic distal radius fractures while reducing implant profile by 30% — giving surgeons more angular freedom and patients less hardware prominence.
              </p>
            </div>
          </div>

          {/* Warning */}
          <div style={{
            marginTop: 20,
            background: 'var(--amber-50)',
            border: '1px solid var(--amber-200)',
            borderRadius: 8,
            padding: 14,
            display: 'flex', gap: 12,
          }}>
            <I.AlertTriangle size={16} style={{ color: 'var(--amber-700)', flexShrink: 0, marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <div className="text-md fw-600" style={{ color: 'var(--amber-700)' }}>Substantiation required</div>
              <div className="text-md text-2" style={{ marginTop: 2, lineHeight: 1.5 }}>
                The claim "30% lower implant profile" is comparative — confirm RA-cleared substantiation before any external use.
              </div>
            </div>
            <button className="btn xs ghost icon" style={{ color: 'var(--amber-700)' }}><I.X size={12} /></button>
          </div>
        </div>

        {/* Footer */}
        <div className="row between" style={{ padding: '16px 28px', borderTop: '1px solid var(--border-subtle)', background: 'var(--surface)' }}>
          <button className="btn"><I.ArrowLeft size={13} /> Back</button>
          <div className="row" style={{ gap: 8 }}>
            <button className="btn ghost" onClick={onClose}>Skip</button>
            <button className="btn primary" onClick={onCreate}>Continue <I.ArrowRight size={13} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

window.ScreenWizard = ScreenWizard;
