# Tasks - Poop Tracker MVP

## 1. Project Setup
- [x] Initialize Next.js project with Tailwind CSS <!-- id: 1 -->
- [x] Install dependencies (`dexie`, `dexie-react-hooks`, `date-fns`, `lucide-react`, `@ducanh2912/next-pwa`) <!-- id: 2 -->
- [x] Configure `manifest.json` and PWA settings in `next.config.js` <!-- id: 3 -->
- [x] Set up `index.css` with global styles (Tailwind layers) <!-- id: 4 -->

## 2. Core Infrastructure
- [x] Create `lib/db.ts` (Dexie database instance & schema) <!-- id: 5 -->
- [x] Create `components/nav/InstallPWA.tsx` (Install prompt - optional but good) <!-- id: 6 -->

## 3. UI Components (Base)
- [x] Create `components/ui/Button.tsx` <!-- id: 7 -->
- [x] Create `components/ui/Card.tsx` <!-- id: 8 -->
- [x] Create `components/ui/Input.tsx` & `Textarea.tsx` <!-- id: 9 -->

## 4. Feature: Logging
- [x] Create `components/log/BristolScaleSelector.tsx` (Visual selector 1-7) <!-- id: 10 -->
- [x] Create `components/log/SymptomSelector.tsx` (Checkbox grid) <!-- id: 11 -->
- [x] Create `app/log/page.tsx` (Main logging form) <!-- id: 12 -->
- [x] Implement `handleSubmit` logic to save to Dexie <!-- id: 13 -->

## 5. Feature: Dashboard & History
- [x] Create `components/dashboard/RecentLogs.tsx` (List view with `useLiveQuery`) <!-- id: 14 -->
- [x] Create `app/page.tsx` (Dashboard layout with FAB) <!-- id: 15 -->
- [x] Create `app/history/page.tsx` (Full history list) <!-- id: 16 -->

## 6. Feature: Export
- [x] Implement JSON/CSV export function in `app/history/page.tsx` <!-- id: 17 -->

## 7. Polish & Verification
- [x] Verify Offline capabilities (Service Worker) <!-- id: 18 -->
- [x] Mobile responsiveness check <!-- id: 19 -->
