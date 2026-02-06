# Poop Tracker - Specification

## 1. Goal
Build a mobile-first, offline-capable (PWA) “Poop Tracker” dashboard to help users track bowel movements for health insights.

## 2. Core Features (MVP)
*   **Local-First Architecture**: All data stored locally (IndexedDB). No login required.
*   **Quick Logging**: Log a bowel movement in under 10 seconds.
*   **Offline Support**: Fully functional without internet (PWA).
*   **Medical Export**: Export history for doctor visits.

## 3. User Stories
### Logging
*   **As a user**, I want a floating "+" button on the dashboard so I can quickly start a log.
*   **As a user**, I want to record:
    *   Time (default = now)
    *   Poop Type (Bristol Stool Scale 1–7)
    *   Amount (Small / Medium / Large)
    *   Effort (Easy / Normal / Strained)
    *   Symptoms (Bloating, Pain, Blood, Urgency, Incomplete feeling)
    *   Note (Free text)
*   **As a user**, I want to skip the photo upload (feature excluded).

### Dashboard & Insights
*   **As a user**, I want to see my recent history list.
*   **As a user**, I want to see simple trends (e.g., "Last 7 days").

### Data Management
*   **As a user**, I want my data to persist on my device (IndexedDB) so I own my data.
*   **As a user**, I want to export my logs (CSV/JSON) to share with my doctor.

## 4. Non-Functional Requirements
*   **Stack**: Next.js, Tailwind CSS.
*   **Storage**: Dexie.js (IndexedDB wrapper).
*   **PWA**: `next-pwa` or `@ducanh2912/next-pwa` for manifest/service worker.
*   **Performance**: < 100ms interaction time.
