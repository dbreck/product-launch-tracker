# Information Architecture

## Top-level navigation (left sidebar)

```
🏠 Portfolio          (default landing)
🚀 Launches
📅 Calendar
🎨 Assets
📊 Reports
🔔 Inbox / Activity
⚙️ Settings
```

## Page hierarchy

```
/portfolio                          Portfolio Dashboard (executive heatmap)
/launches                           All launches list + filters
/launches/new                       New Launch Wizard (5-step)
/launches/:id                       Launch Detail (default: Overview tab)
  ├── /overview                     Hero + phase progress + health snapshot
  ├── /timeline                     Phase-gate Gantt + dependencies
  ├── /tasks                        Task list (filter by category, owner, phase)
  ├── /assets                       Linked digital assets
  ├── /budget                       Budget tracking
  ├── /stakeholders                 RACI / contact list
  ├── /risks                        Risk register
  └── /activity                     Audit log
/calendar                           Cross-launch milestone calendar
/assets                             Org-wide asset library (cross-launch)
/reports                            Generated status reports + exports
/inbox                              Notifications + assigned tasks across all launches
/settings
  ├── /team                         User management
  ├── /phase-templates              Customize the 5-phase model
  ├── /integrations                 Slack, Salesforce, Veeva, Jira, Smartsheet
  ├── /branding                     Org logo, colors (for reports)
  └── /billing
```

## Top bar (global)
- Logo / org switcher (if multi-org)
- Global search (launches, tasks, assets, people)
- "+ New" quick-add menu (launch, task, asset)
- Notifications bell
- User avatar / menu

## Screen inventory (for design pass)

### Priority 1 — must-design for v0
1. **Portfolio Dashboard** — the home screen money shot
2. **Launches List** — table view with filters
3. **Launch Detail / Overview** — single-launch command center
4. **Launch Detail / Timeline** — phase-gate visualization
5. **New Launch Wizard / AI Brief** — onboarding + AI positioning gen
6. **Calendar View** — cross-launch milestones

### Priority 2 — round out the MVP
7. Launch Detail / Tasks
8. Launch Detail / Assets
9. Launch Detail / Budget
10. Reports
11. Settings / Integrations

### Priority 3 — nice to have for v0
12. Empty states (no launches yet, empty asset library)
13. Notifications panel
14. Mobile responsive views
