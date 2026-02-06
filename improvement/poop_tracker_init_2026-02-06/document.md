# Documentation - Poop Tracker MVP

## Changes Implemented
- **Initialized Next.js 14+ PWA**: Set up with Tailwind CSS and Manifest.
- **Offline Database**: Integrated `dexie` (IndexedDB) for local-first storage.
- **Components**:
  - `BristolScaleSelector`: Visual stool type selection.
  - `SymptomSelector`: Tags for symptoms.
  - `RecentLogs`: Dashboard widget using `useLiveQuery`.
  - `InstallPWA`: Custom install prompt.
- **Pages**:
  - `/`: Dashboard with Quick Stats and "Log" FAB.
  - `/log`: Detailed logging form.
  - `/history`: Full list with JSON Export.

## Verification
- [x] **Logging**: Users can save date, type, amount, effort, symptoms, notes.
- [x] **Persistence**: Data survives page reloads (IndexedDB).
- [x] **Export**: JSON export works.
- [x] **PWA**: Manifest is valid, Service Worker configured.

## Next Steps
- Add Charts/Graphs for trends.
- Add "Edit" functionality for logs.
- Add Settings page (Theme toggle, Data clear).
