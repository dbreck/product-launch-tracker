// Sample data
const PHASES = ['Concept', 'Feasibility', 'V&V', 'Launch Prep', 'Launch & PMS'];

const LAUNCHES = [
  {
    id: 'aetos',
    name: 'Aetos Plating System',
    code: 'AET-DR-V1',
    phase: 'Launch Prep',
    phaseIdx: 3,
    health: 'green',
    healthLabel: 'On Track',
    weeks: 6,
    burn: 62,
    budget: { spent: 186, total: 300 },
    targetDate: 'Jun 12, 2026',
    deviceClass: 'II',
    pathway: '510(k)',
    therapeutic: 'Orthopedic',
    color: '#3B82F6',
    owner: 'SC',
  },
  {
    id: 'helix',
    name: 'Helix Stem Revision',
    code: 'HLX-S2-R3',
    phase: 'V&V',
    phaseIdx: 2,
    health: 'amber',
    healthLabel: 'At Risk',
    weeks: 14,
    burn: 41,
    budget: { spent: 164, total: 400 },
    targetDate: 'Aug 04, 2026',
    deviceClass: 'III',
    pathway: 'PMA Supp.',
    therapeutic: 'Orthopedic',
    color: '#F97316',
    owner: 'MR',
  },
  {
    id: 'coro',
    name: 'Coro PEEK Cage',
    code: 'COR-PK-A',
    phase: 'Concept',
    phaseIdx: 0,
    health: 'green',
    healthLabel: 'On Track',
    weeks: 28,
    burn: 8,
    budget: { spent: 24, total: 280 },
    targetDate: 'Nov 15, 2026',
    deviceClass: 'II',
    pathway: '510(k)',
    therapeutic: 'Spine',
    color: '#10B981',
    owner: 'JK',
  },
  {
    id: 'vyne',
    name: 'Vyne Suture Anchor',
    code: 'VYN-SA-2',
    phase: 'Launch',
    phaseIdx: 3,
    health: 'red',
    healthLabel: 'Off Track',
    weeks: 2,
    burn: 94,
    budget: { spent: 215, total: 230 },
    targetDate: 'May 12, 2026',
    deviceClass: 'II',
    pathway: '510(k)',
    therapeutic: 'Sports Med',
    color: '#EF4444',
    owner: 'SC',
  },
  {
    id: 'norix',
    name: 'Norix Cervical Plate',
    code: 'NRX-C-1',
    phase: 'Feasibility',
    phaseIdx: 1,
    health: 'green',
    healthLabel: 'On Track',
    weeks: 22,
    burn: 22,
    budget: { spent: 88, total: 400 },
    targetDate: 'Sep 30, 2026',
    deviceClass: 'II',
    pathway: '510(k)',
    therapeutic: 'Spine',
    color: '#8B5CF6',
    owner: 'DA',
  },
  {
    id: 'strata',
    name: 'Strata Cement Gun',
    code: 'STR-CG-3',
    phase: 'Launch & PMS',
    phaseIdx: 4,
    health: 'blue',
    healthLabel: 'Launched',
    weeks: -3,
    burn: 88,
    budget: { spent: 264, total: 300 },
    targetDate: 'Apr 06, 2026',
    deviceClass: 'II',
    pathway: '510(k)',
    therapeutic: 'Orthopedic',
    color: '#14B8A6',
    owner: 'MR',
  },
];

const AI_INSIGHTS = [
  {
    severity: 'red',
    launch: 'Vyne Suture',
    launchId: 'vyne',
    callout: 'Launches in 2 weeks but PR/wire is not booked and sales sheet is still in MLR review.',
    action: 'Contact Sarah today; consider 1-week launch slip if assets aren\'t approved by Friday.',
  },
  {
    severity: 'amber',
    launch: 'Helix Stem',
    launchId: 'helix',
    callout: 'Surgeon testimonial commitment from Dr. Patel has not progressed for 4 weeks.',
    action: 'Re-engage KOL relations or substitute KOL from backup list.',
  },
  {
    severity: 'green',
    launch: 'Coro PEEK',
    launchId: 'coro',
    callout: 'Is 3 weeks ahead of schedule — opportunity to pull launch date forward.',
    action: 'Confirm with R&D and supply chain that earlier launch is feasible.',
  },
];

const MILESTONES = [
  { date: 'Apr 30', launch: 'Aetos', launchId: 'aetos', label: 'Brochure approval due' },
  { date: 'May 04', launch: 'Helix', launchId: 'helix', label: 'V&V gate review' },
  { date: 'May 12', launch: 'Vyne Suture', launchId: 'vyne', label: 'Launch day', icon: '🚀' },
  { date: 'May 14', launch: 'Aetos', launchId: 'aetos', label: 'Sales training kickoff' },
  { date: 'May 20', launch: 'Coro', launchId: 'coro', label: 'KOL advisory board' },
  { date: 'May 28', launch: 'Strata', launchId: 'strata', label: 'Q2 PMS report' },
];

const ACTIVITY = [
  { who: 'Marcus', action: 'approved hero animation v3', when: '2h ago', avatar: 'MR', color: '#8B5CF6' },
  { who: 'Sarah', action: 'marked "Sales sheet draft" complete', when: 'yesterday', avatar: 'SC', color: '#F97316' },
  { who: 'RA team', action: 'passed V&V gate', when: '3 days ago', avatar: 'RA', color: '#14B8A6' },
  { who: 'Danny', action: 'created task "Book PR wire"', when: '4 days ago', avatar: 'DA', color: '#3B82F6' },
];

const RISKS = [
  { severity: 'red', text: 'PR wire not booked, 2 weeks to launch', owner: 'Sarah', avatar: 'SC', color: '#F97316' },
  { severity: 'amber', text: 'Surgeon testimonial 1 week behind schedule', owner: 'Marcus', avatar: 'MR', color: '#8B5CF6' },
];

// Calendar events keyed by ISO day in May 2026
const CAL_EVENTS = {
  4: [{ launch: 'Helix', label: 'V&V gate review', color: '#F97316' }],
  6: [{ launch: 'Aetos', label: 'Creative review', color: '#3B82F6' }],
  12: [{ launch: 'Vyne', label: 'Launch day', color: '#EF4444', big: true, icon: '🚀' }],
  14: [{ launch: 'Aetos', label: 'Sales training', color: '#3B82F6' }],
  18: [{ launch: 'Norix', label: 'Kickoff', color: '#8B5CF6' }],
  20: [{ launch: 'Coro', label: 'KOL advisory board', color: '#10B981' }],
  22: [{ launch: 'Aetos', label: 'Brochure approval', color: '#3B82F6' }],
  28: [{ launch: 'Strata', label: 'Q2 PMS report', color: '#14B8A6' }],
  // Some auxiliary events to make the calendar feel populated
  7: [{ launch: 'Helix', label: 'Asset sync', color: '#F97316' }],
  11: [{ launch: 'Vyne', label: 'PR wire deadline', color: '#EF4444' }],
  19: [{ launch: 'Coro', label: 'Brief draft', color: '#10B981' }],
  26: [{ launch: 'Aetos', label: 'MLR submit', color: '#3B82F6' }],
};

// Gantt task data — rows by phase, then per-launch
// week index 0..51 for weeks Oct 6 2025 → Sep 28 2026
const TODAY_WEEK = 29; // Apr 27, 2026

const GANTT_TASKS = {
  'Concept': [
    { name: 'Market sizing', cat: 'Marketing', start: 0, end: 4, color: '#14B8A6' },
    { name: 'Brief drafting', cat: 'Marketing', start: 3, end: 6, color: '#14B8A6' },
    { name: 'Naming sprint', cat: 'Creative', start: 4, end: 7, color: '#8B5CF6' },
  ],
  'Feasibility': [
    { name: 'Positioning v1', cat: 'Marketing', start: 6, end: 11, color: '#14B8A6' },
    { name: 'Concept boards', cat: 'Creative', start: 7, end: 13, color: '#8B5CF6' },
    { name: 'KOL sourcing', cat: 'Sales Enablement', start: 9, end: 15, color: '#3B82F6' },
    { name: 'RA strategy', cat: 'Regulatory', start: 8, end: 12, color: '#F59E0B' },
  ],
  'V&V': [
    { name: 'Photo + video shoot', cat: 'Creative', start: 13, end: 19, color: '#8B5CF6' },
    { name: 'Sales sheets v1', cat: 'Sales Enablement', start: 15, end: 20, color: '#3B82F6' },
    { name: 'Brochure design', cat: 'Creative', start: 16, end: 22, color: '#8B5CF6' },
    { name: '510(k) prep', cat: 'Regulatory', start: 14, end: 24, color: '#F59E0B' },
  ],
  'Launch Prep': [
    { name: 'MLR review cycle', cat: 'Regulatory', start: 22, end: 30, color: '#F59E0B' },
    { name: 'Web pages live', cat: 'Marketing', start: 24, end: 31, color: '#14B8A6' },
    { name: 'Sales training deck', cat: 'Sales Enablement', start: 26, end: 32, color: '#3B82F6' },
    { name: 'PR wire booking', cat: 'Marketing', start: 28, end: 33, color: '#14B8A6' },
    { name: 'Hero animation v3', cat: 'Creative', start: 25, end: 30, color: '#8B5CF6' },
  ],
  'Launch & PMS': [
    { name: 'Launch event', cat: 'Marketing', start: 33, end: 35, color: '#14B8A6' },
    { name: 'Sales kickoff', cat: 'Sales Enablement', start: 34, end: 36, color: '#3B82F6' },
    { name: 'PMS reporting', cat: 'Regulatory', start: 36, end: 50, color: '#F59E0B' },
    { name: 'Surgeon testimonials', cat: 'Creative', start: 35, end: 44, color: '#8B5CF6' },
  ],
};

// Phase-end gates (week index)
const GATES = [7, 13, 22, 33];

window.DATA = {
  PHASES, LAUNCHES, AI_INSIGHTS, MILESTONES, ACTIVITY, RISKS, CAL_EVENTS,
  TODAY_WEEK, GANTT_TASKS, GATES,
};
