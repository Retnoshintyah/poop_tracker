# Poop Tracker - Technical Design

## 1. Architecture
*   **Framework**: Next.js 14+ (App Router).
*   **Styling**: Tailwind CSS (Mobile-first, Utility classes).
*   **Database**: Client-side IndexedDB using `Dexie.js`.
*   **PWA**: `@ducanh2912/next-pwa` for offline capabilities (Service Worker, Manifest).
*   **State Management**: React Query (TanStack Query) for async state syncing with Dexie (optional, or just `useLiveQuery` from Dexie).

## 2. Data Model (Dexie Schema)

```typescript
interface PoopLog {
  id?: number; // Auto-increment
  timestamp: number; // Unix timestamp
  type: 1 | 2 | 3 | 4 | 5 | 6 | 7; // Bristol scale
  amount: 'Small' | 'Medium' | 'Large';
  effort: 'Easy' | 'Normal' | 'Strained';
  symptoms: string[]; // ['Bloating', 'Pain', 'Blood', 'Urgency', 'Incomplete']
  note: string;
  createdAt: number;
}
```

## 3. Component Hierarchy

```
app/
├── layout.tsx (Main Layout, ThemeProvider, PWA Setup)
├── page.tsx (Dashboard: Recent Logs + Quick Stats)
├── log/
│   └── page.tsx (Log Form)
├── history/
│   └── page.tsx (Full List + Export)
└── components/
    ├── ui/ (Button, Card, Badge - Shadcn-like or custom Tailwind)
    ├── LogButton.tsx (Floating Action Button)
    ├── StoolTypeSelector.tsx (Bristol Scale Visuals)
    ├── SymptomSelector.tsx (Checkbox Grid)
    └── LogList.tsx (Visual feed of history)
```

## 4. Key Workflows

### A. Logging Flow
1.  User taps FAB (`LogButton`).
2.  Navigates to `/log` (or opens Sheet/Modal).
3.  `useForm` handles inputs.
4.  On Submit -> `db.logs.add(data)`.
5.  Redirect to Dashboard.

### B. Offline Strategy
1.  Service Worker caches app shell (HTML/CSS/JS).
2.  IndexedDB persists data locally.
3.  Design should visually indicate if app is offline (optional, as it's local-first it might not matter much).

## 5. Dependencies
*   `dexie`: Local DB.
*   `dexie-react-hooks`: For reactive Dexie queries.
*   `date-fns`: Date formatting.
*   `lucide-react`: Icons.
*   `clsx`, `tailwind-merge`: Class management.
