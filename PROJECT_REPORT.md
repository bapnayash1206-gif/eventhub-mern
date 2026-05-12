# EventHub (Event Management System using Dashboard) - Project Documentation

This document is a report-ready, end-to-end description of the EventHub project: what it is, how it works, what features exist for each role, what technologies are used, how data flows, what is simulated vs persistent, and how to extend it with backend and database later.

## 1. Project Summary

EventHub is a React + Vite single-page application (SPA) for managing and participating in college events. It provides role-based UI behavior for:

- Student: browse events, register, download certificate (if attended), submit event feedback
- Organizer: access scanner module, view event resources, export report, view live tracker on dashboard
- Admin: organizer features + approve/reject pending events

Current implementation is frontend-only (no backend). Authentication and data are simulated with mock data and browser storage.

## 2. Current Tech Stack

### 2.1 Framework and Tooling

- React (JSX + hooks)
- Vite (dev server + production build)
- React Router (SPA routing)

### 2.2 Styling and UI

- Tailwind CSS v4
- shadcn-style UI components (in `src/app/components/ui/`)
- Radix UI primitives (used by the UI kit)
- Lucide React icons

### 2.3 Visualization and UX Libraries

- Recharts (charts on Dashboard)
- Sonner (toast notifications)
- jsPDF (PDF certificate generation)

### 2.4 State and Storage

- React local state (`useState`) inside each page
- React Context for auth (`src/app/lib/auth.jsx`)
- localStorage (stores the logged-in user object)
- Mock data (`src/app/lib/mockData.ts`) for events, registrations, notifications, leaderboard

## 3. How to Run the Project

From the project folder:

```powershell
npm install
npm run dev
```

Production build:

```powershell
npm run build
```

## 4. Source Code Structure (High Level)

- `src/main.jsx`: app entry, mounts React app
- `src/app/App.jsx`: wraps Router and AuthProvider, renders toast Toaster
- `src/app/routes.jsx`: route configuration (login/signup + layout with children)
- `src/app/components/Layout.jsx`: sidebar shell + role-based nav + mobile sheet
- `src/app/pages/*`: application pages
- `src/app/components/ui/*`: reusable UI kit (buttons, cards, dialogs, selects, etc.)
- `src/app/lib/auth.jsx`: auth context + localStorage session
- `src/app/lib/mockData.ts`: mock dataset models and data
- `src/styles/*` and `src/styles/theme.css`: theme variables and base styles

## 5. Application Architecture (Frontend-Only)

### 5.1 Architecture Overview

- The app is a SPA.
- Navigation is client-side via React Router.
- Auth is simulated with React Context + localStorage.
- Event data is in mock arrays; some interactions update local component state only.
- No backend API, no real DB.

### 5.2 Architecture Diagram (Mermaid)

Paste this into a Mermaid renderer:

```mermaid
flowchart TD
    U[User] --> R[React SPA (Vite)]
    R --> RR[React Router]
    RR --> P[Pages]
    P --> L[Layout + Sidebar]
    P --> UI[UI Components (shadcn/Radix)]
    P --> C[Charts (Recharts)]
    P --> T[Toasts (Sonner)]
    P --> PDF[jsPDF Certificate Export]
    P --> A[Auth Context]
    A --> LS[localStorage]
    P --> MD[Mock Data]
    MD --> E[Events]
    MD --> REG[Registrations]
    MD --> N[Notifications]
    MD --> LB[Leaderboard]
```

## 6. Routing and Pages

Routes are defined in `src/app/routes.jsx`.

- `/login`: Login page
- `/signup`: Signup page
- Layout routes (sidebar shell):
  - `/dashboard`
  - `/events`
  - `/scanner` (organizer/admin only)
  - `/leaderboard`
  - `/notifications`
  - `/feedback`
  - `/profile`
  - `/settings`
- `*`: NotFound page

## 7. Role-Based Functionality

Role-based behavior is enforced using conditional rendering in pages and in the sidebar nav list.

### 7.1 Student

- Can view Dashboard
- Can browse events and register for approved upcoming events
- Can download certificate for attended completed events (PDF)
- Can submit event feedback (inside Events page for attended completed events)
- Does not see Scanner in sidebar
- Does not see Admin approval controls
- Does not see Export Report button on Dashboard
- Does not see Live Attendance Tracker on Dashboard
- Does not see event resources section

### 7.2 Organizer

- Sees Scanner in sidebar and can use it
- Can view event resources section in Events page
- Can export report on Dashboard (CSV)
- Sees Live Attendance Tracker on Dashboard
- Cannot approve/reject events
- Does not use student registration/certificate flow

### 7.3 Admin

- Same access as Organizer plus:
  - Approve events
  - Reject (remove) events

## 8. Auth (Working Principle)

Auth lives in `src/app/lib/auth.jsx`.

- On app load, user is initialized from `localStorage.getItem('user')`.
- Login creates a mock user:
  - role is inferred from email:
    - contains "admin" => admin
    - contains "organizer" => organizer
    - else student
- Signup creates a mock user with selected role.
- Logout clears user state and removes localStorage entry.
- Profile updates write back to localStorage (name/email updates persist).

Important:
- No password validation, hashing, or secure auth exists yet (frontend-only demo).

## 9. Data Layer (Mock Data)

Mock data is defined in `src/app/lib/mockData.ts`:

- `mockEvents`: events data with fields like category, capacity, registered, checkedIn, sponsors, resources, rating, approved
- `mockRegistrations`: registrations with ticket IDs and check-in status
- `mockNotifications`: notifications with timestamps and read flags
- `mockLeaderboard`: leaderboard entries with badges

## 10. What Persists vs What Is Temporary

### 10.1 Persists After Refresh

- Logged-in user session (name/email/role): stored in localStorage by auth context
- Profile updates (name/email): saved to localStorage via `updateProfile`

### 10.2 Temporary (Resets on Refresh)

Most page interactions are kept only in local component state:

- Event registrations created in Events page state
- Approval changes done by admin in Events page state
- Scanner check-ins done in Scanner page state
- Notification read/unread state on Notifications page state
- Settings toggles and selected options (Settings page state)
- Feedback form submission in Feedback page (no storage)

Reason:
- No global app store for events/registrations and no backend persistence.

## 11. Module-by-Module Working Principles

### 11.1 Dashboard (`src/app/pages/Dashboard.jsx`)

Shows:

- Stat cards (Total Events, Registrations, Events Attended, Badges Earned)
- Charts:
  - Bar chart: registered vs checked-in for some events
  - Pie chart: distribution by event category
- Upcoming events list

Organizer/Admin only:

- Export report button (CSV download)
- Live attendance tracker (progress bars)

Includes loading skeletons (UI-only simulated loading).

### 11.2 Events (`src/app/pages/Events.jsx`)

Shows:

- Search + category filter
- Event cards:
  - image with overlay
  - category badge
  - approval badge (Approved / Pending review)
  - rating badge (if rating exists)
  - organizer and fill rate
  - date/time, registered count, location
  - sponsors

Student:

- Register button for approved upcoming events
- Registered status after registering
- Certificate download for attended completed events
- Event feedback dialog for attended completed events (if feedback not already given)

Organizer/Admin:

- Resources needed section (badges for resources)

Admin:

- Approve/Reject controls for unapproved events

### 11.3 Scanner (`src/app/pages/Scanner.jsx`)

Purpose:

- Manual ticket-ID scan simulation.

Flow:

- Enter ticket ID and click Scan
- If invalid ticket => error toast + status
- If already checked in => warning toast + status
- Else mark checked in => success toast + status

Also shows:

- Recent check-ins list (last 5)
- Summary stat cards (total registered, checked in, pending)

### 11.4 Notifications (`src/app/pages/Notifications.jsx`)

Purpose:

- Display notifications (from mock data).

Functions:

- Mark one as read
- Mark all as read
- Shows "unread count"
- Shows relative time (hours/days)

### 11.5 Leaderboard (`src/app/pages/Leaderboard.jsx`)

Purpose:

- Display top students by participation.

Shows:

- Top 3 cards with icons
- All rankings list
- Badges per student

### 11.6 Profile (`src/app/pages/Profile.jsx`)

Purpose:

- Display and edit user profile name/email.
- Show basic stats and recent registrations.

Important note:

- Stats and recent registrations are calculated from `mockRegistrations`, not from event registration state inside Events page, so they may not reflect newly registered events unless data is unified later.

### 11.7 Settings (`src/app/pages/Settings.jsx`)

Purpose:

- UI toggles and selects for preferences.

Behavior:

- Save button only shows toast.
- Settings are not persisted anywhere (no backend/localStorage).

### 11.8 Feedback (`src/app/pages/Feedback.jsx`)

Purpose:

- Collect general feedback (category, rating, message).

Behavior:

- On submit: toast success + resets form.
- Not stored anywhere.

## 12. Design System / UI Improvements (Current)

Shared UI primitives introduced:

- `PageContainer`: consistent page padding and max width
- `SectionHeader`: consistent title/description/actions header
- `StatCard`: consistent KPI card design
- `EmptyState`: consistent empty-state blocks

Global theme improvements:

- updated colors and background in `src/styles/theme.css`
- refined card, button, badge styling in `src/app/components/ui/*`

## 13. Known Limitations (Current MVP)

- No backend server
- No database
- No secure authentication (password hashing, JWT, sessions)
- Most interactive updates are local-state only and reset on refresh
- Some pages use mock data while other pages update local state, causing cross-page inconsistency (e.g., Profile vs Events registrations)

## 14. Future Scope: Backend + Database Plan

This section describes what to add next to make the app production-ready.

### 14.1 Recommended Backend Stack (Simple Full-Stack)

- Node.js + Express
- MongoDB + Mongoose
- JWT for auth
- bcrypt for password hashing
- CORS + dotenv

### 14.2 Database Entities (Proposed)

- users
- events
- registrations
- notifications
- feedbacks

### 14.3 Proposed ER Diagram (Mermaid)

```mermaid
erDiagram
  USERS ||--o{ REGISTRATIONS : registers
  EVENTS ||--o{ REGISTRATIONS : contains
  USERS ||--o{ NOTIFICATIONS : receives
  USERS ||--o{ FEEDBACKS : writes
  EVENTS ||--o{ FEEDBACKS : has

  USERS {
    string id
    string name
    string email
    string passwordHash
    string role
    int eventsAttended
  }

  EVENTS {
    string id
    string title
    string category
    string date
    int capacity
    int registered
    int checkedIn
    boolean approved
  }

  REGISTRATIONS {
    string id
    string eventId
    string userId
    string ticketId
    string status
    boolean checkedIn
  }

  NOTIFICATIONS {
    string id
    string userId
    string type
    string message
    string timestamp
    boolean read
  }

  FEEDBACKS {
    string id
    string eventId
    string userId
    int rating
    string comment
  }
```

### 14.4 Proposed REST API (Minimal)

- `POST /auth/signup`
- `POST /auth/login`
- `GET /users/me`
- `PUT /users/me`
- `GET /events`
- `POST /events` (organizer/admin)
- `PUT /events/:id` (organizer/admin)
- `PUT /events/:id/approve` (admin)
- `DELETE /events/:id` (admin)
- `POST /registrations` (student)
- `GET /registrations/me` (student)
- `POST /scanner/checkin` (organizer/admin)
- `GET /notifications`
- `PUT /notifications/:id/read`
- `POST /feedback` (student)

## 15. Report Checklist (What To Put In Your Final Report)

Suggested report sections and what to include:

- Abstract: project goal + roles + dashboard approach
- Introduction: need for event management system
- Existing system + limitations
- Proposed system
- System analysis: objectives, scope, requirements, feasibility
- System design: architecture diagram, ER diagram, API design
- Implementation: tech stack + module descriptions
- Testing: routing checks, role-based checks, scanner flow checks, event registration flow checks
- Results + conclusion
- Future scope: backend + DB integration

## 16. File References (Important)

- `src/app/lib/auth.jsx`: auth and localStorage persistence
- `src/app/lib/mockData.ts`: all mock datasets
- `src/app/routes.jsx`: application routing
- `src/app/components/Layout.jsx`: sidebar + mobile sheet
- `src/app/pages/*`: feature pages

