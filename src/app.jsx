// App shell + router
const { useState } = React;

function App() {
  const [route, setRoute] = useState({ screen: 'portfolio', launchId: null, tab: 'overview' });
  const [showWizard, setShowWizard] = useState(false);

  const open = (screen, opts = {}) => setRoute({ screen, launchId: opts.launchId || null, tab: opts.tab || 'overview' });

  let crumb = null, title = '';
  switch (route.screen) {
    case 'portfolio': title = 'Portfolio'; break;
    case 'launches': title = 'Launches'; break;
    case 'launch':
      crumb = 'Launches'; title = 'Aetos Plating System'; break;
    case 'calendar': title = 'Calendar'; break;
    case 'empty': title = 'Get started'; break;
    default: title = route.screen;
  }

  let content;
  if (route.screen === 'portfolio' || route.screen === 'launches') {
    content = (
      <window.ScreenPortfolio
        onOpenLaunch={(id) => open('launch', { launchId: id, tab: 'overview' })}
        onNewLaunch={() => setShowWizard(true)}
      />
    );
  } else if (route.screen === 'launch') {
    if (route.tab === 'timeline') {
      content = (
        <window.ScreenTimeline
          onBack={() => open('portfolio')}
          onTab={(t) => open('launch', { launchId: route.launchId, tab: t })}
          tab={route.tab}
        />
      );
    } else {
      content = (
        <window.ScreenLaunchOverview
          onBack={() => open('portfolio')}
          onTab={(t) => open('launch', { launchId: route.launchId, tab: t })}
          tab={route.tab}
        />
      );
    }
  } else if (route.screen === 'calendar') {
    content = <window.ScreenCalendar />;
  } else if (route.screen === 'empty') {
    content = <window.ScreenEmpty onNew={() => setShowWizard(true)} />;
  } else {
    // generic placeholder for less-built screens
    content = (
      <div className="page fade-in">
        <div className="page-header">
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">This area isn't designed in this prototype yet.</p>
        </div>
        <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>
          <I.Layers size={32} style={{ margin: '0 auto 12px', display: 'block' }} />
          <div className="text-md fw-600">Coming soon</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <window.UI.Sidebar
        active={route.screen === 'launch' ? 'launches' : route.screen}
        setActive={(k) => open(k)}
      />
      <div>
        <window.UI.Topbar title={title} crumb={crumb} onNew={() => setShowWizard(true)} />
        {content}
        {showWizard && (
          <window.ScreenWizard
            onClose={() => setShowWizard(false)}
            onCreate={() => { setShowWizard(false); open('launch', { launchId: 'aetos', tab: 'overview' }); }}
          />
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
