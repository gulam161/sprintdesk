# SprintDesk — Sprint Management Dashboard

A production-grade, single-page sprint management application built for software engineering teams. SprintDesk provides an end-to-end workspace for managing sprint lifecycles with real-time Kanban workflows, data visualizations, live background notification polling, role-based session management, and a custom design system.

---

## Live Demo & Credentials

- **Demo URL**: https://sprintdesk-g.vercel.app
- **Demo Credentials**:
  - **Username**: `emilys`
  - **Password**: `emilyspass`
    _(Any valid [DummyJSON](https://dummyjson.com/users) user credentials will authenticate)_

---

## Technology Stack & Architecture

### Mandatory Core Stack

| Category         | Technology     | Version    | Purpose                                             |
| ---------------- | -------------- | ---------- | --------------------------------------------------- |
| **Framework**    | React          | `18.3.1`   | Core UI engine                                      |
| **Language**     | TypeScript     | `~6.0.2`   | Strict mode typing (`strict: true`)                 |
| **Build Tool**   | Vite           | `^8.2.0`   | Fast dev server & optimized bundle building         |
| **Server State** | TanStack Query | `v5.101.4` | Caching, deduplication, polling lifecycle           |
| **Client State** | Zustand        | `v5.0.15`  | Global board, auth, notification & theme stores     |
| **Styling**      | Tailwind CSS   | `v3.4.19`  | Custom design tokens, dark mode, animations         |
| **Routing**      | React Router   | `v6.30.6`  | Route-level code-splitting with `lazy` & `Suspense` |
| **Charts**       | Recharts       | `v3.10.1`  | Responsive, animated data visualizations            |
| **Drag & Drop**  | @dnd-kit/core  | `v6.3.1`   | Accessible pointer & keyboard DnD                   |
| **Testing**      | Vitest + RTL   | `v4.1.11`  | Unit & component integration testing (56 tests)     |

---

## System Architecture & Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                       UI Components                         │
│   (KanbanBoard, TaskDrawer, Charts, NotificationPanel, ...) │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    Custom Hooks Layer                       │
│    (useAuth, useBoard, useAnalytics, useNotifications)     │
└──────────────┬───────────────────────────────┬──────────────┘
               │                               │
               ▼                               ▼
┌──────────────────────────────┐ ┌────────────────────────────┐
│      TanStack Query v5       │ │       Zustand Stores       │
│  (Caching, Polling, Refresh) │ │ (Board, Auth, Notification)│
└──────────────┬───────────────┘ └─────────────┬──────────────┘
               │                               │
               ▼                               ▼
┌──────────────────────────────┐ ┌────────────────────────────┐
│     Service Layer / API      │ │    localStorage Storage    │
│  (auth, board, notifications)│ │   (Namespaced Persistence) │
└──────────────┬───────────────┘ └────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────┐
│                        Data Sources                         │
│  • DummyJSON (Auth/Refresh)                                 │
│  • JSONPlaceholder (Simulated Notification Polling)         │
│  • mock-data.json (Initial Board Tasks, Sprints, Comments)  │
└─────────────────────────────────────────────────────────────┘
```

---

## State Management Principles

1. **Server State (TanStack Query v5)**:
   - Manages asynchronous network lifecycles, caching, request deduplication, and polling.
   - Background polling for notifications suspends automatically when the browser tab is hidden using the **Page Visibility API** (`refetchIntervalInBackground: false`).

2. **Client State (Zustand)**:
   - **Auth Store**: Access token is stored strictly in memory. Session persistence across page reloads uses a silent token refresh via Axios interceptors.
   - **Board Store**: Real-time task ordering, column transitions, inline metadata edits, comment threads, undo move history, and search/filter states. Persists seamlessly to `localStorage`.
   - **Notification Store**: Manages read/unread states, unread counters, deduplication of unseen post IDs, and multi-page pagination.
   - **Theme Store**: Light/dark mode switching with system preference detection and local persistence.

3. **Local Component State (`useState`, `useRef`)**:
   - Confined to transient UI concerns (e.g., active modal open states, dropdown focus traps, form inputs).

---

## Key Features

### 1. Secure Authentication Flow (Task 01)

- **Token Segregation**: Access token kept in memory; refresh token stored in namespaced storage.
- **Silent Refresh Interceptor**: Axios interceptor captures `401 Unauthorized`, queues concurrent requests with a shared refresh promise, executes token refresh against DummyJSON, and retries the original requests transparently.
- **Route Guards**: `ProtectedRoute` and `PublicRoute` prevent unauthorized access while displaying a full-screen loading state during initial session validation.

### 2. Interactive Kanban Sprint Board (Task 02)

- **4 Dedicated Columns**: `Backlog`, `In Progress`, `Review`, and `Done`.
- **Drag-and-Drop (@dnd-kit)**: Cross-column and within-column reordering with pointer and keyboard sensors, animated drop indicators, and floating drag overlay.
- **Slide-over Task Drawer**: Deep-dive into task details, edit title/description inline, modify assignee/priority/status, and post timestamped comments.
- **Undo Capability**: Snapshot-based rollback for accidental drag-and-drop actions.
- **Filtering & Search**: Real-time search query filtering and dropdown filters for priority and assignee.

### 3. Sprint Analytics & Data Visualizations (Task 03)

- **Sprint Velocity**: Bar chart showing completed vs. total tasks per actual sprint.
- **Task Status Distribution**: Interactive Donut chart displaying column task proportions.
- **Priority Breakdown**: Stacked bar chart showing priority distribution per column.
- **Completion Trend**: Area chart mapping cumulative completed tasks over time from real `completedAt` timestamps.
- **Dynamic Updates**: Charts recompute reactively whenever the board state changes.

### 4. Custom UI Component Library (Task 04)

Built completely from scratch with Tailwind CSS (zero third-party UI libraries):

- `Button` (5 variants, 3 sizes, loading state, focus rings)
- `Input` (labels, error states, helper text, left/right icons)
- `Select` (accessible dropdown with custom chevron and ARIA support)
- `Modal` (portal-rendered dialog with focus trapping and ESC dismiss)
- `Toast` (imperative `toast()` API, auto-dismiss, multiple variants)
- `DataTable` (generic typed table with custom renderers, striped rows, sticky headers)
- `Skeleton` (animated placeholders in text, circular, and rectangular shapes)

### 5. Real-Time Notification System (Task 05)

- Polls `https://jsonplaceholder.typicode.com/posts?_limit=5` every 30 seconds.
- **Page Visibility API**: Automatically pauses polling when the tab is hidden and resumes when visible.
- **Closed-Panel Toast Alert**: Triggers a toast alert when new notifications arrive while the notification panel is closed.
- **Pagination & Read Tracking**: Displays the latest 20 notifications per page with unread badge counter and mark-all-read action.

---

## API Endpoints & Contracts

### 1. Authentication (`https://dummyjson.com`)

- `POST /auth/login`: Authenticates credentials and returns access token + refresh token.
- `POST /auth/refresh`: Refreshes expired sessions silently.
- `GET /auth/me`: Retrieves current authenticated user profile.

### 2. Notification Polling (`https://jsonplaceholder.typicode.com`)

- `GET /posts?_limit=5`: Simulates real-time notification feeds. Unseen post IDs are mapped to `AppNotification` models.

### 3. Local Seed Data (`mock-data.json`)

- Seeds initial 30 tasks, users, sprints, and comment threads.

---

## Getting Started Locally

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/gulam161/sprintdesk.git
cd sprintdesk

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## Verification & Testing

Run the automated test suite with Vitest:

```bash
npm run test
```

### Test Suite Summary

```
 ✓ src/tests/board-store.test.ts (9 tests)
 ✓ src/tests/analytics-service.test.ts (6 tests)
 ✓ src/tests/utils.test.ts (6 tests)
 ✓ src/tests/use-toast.test.tsx (3 tests)
 ✓ src/tests/auth-interceptor.test.ts (4 tests)
 ✓ src/tests/design-system.test.tsx (12 tests)
 ✓ src/tests/notification-components.test.tsx (6 tests)
 ✓ src/tests/notification-store.test.ts (7 tests)
 ✓ src/tests/notification-service.test.ts (3 tests)

 Test Files  9 passed (9)
      Tests  56 passed (56)
```

### Static Analysis & Production Build

```bash
# Run ESLint validation
npm run lint

# Compile TypeScript & build production bundle
npm run build
```

---

## Deployment (Vercel SPA Configuration)

SprintDesk is configured with root `vercel.json` rewrites and `public/_redirects` to route all subpaths (`/dashboard`, `/board`, `/analytics`, `/login`) to `index.html`, ensuring page refreshes work smoothly without 404 errors.

## Optional Bonuses Implemented

- **Undo Move Action**: Snapshot-based rollback for accidental drag-and-drop actions.
- **Keyboard-Accessible Drag-and-Drop**: Full keyboard navigation via `@dnd-kit` Sortable Keyboard coordinates.
- **Multi-criteria Filtering & Search**: Instant title/description keyword search alongside priority and assignee dropdown filters.

---

## Technical Considerations & Future Improvements with Additional Time

While all required assignment deliverables and core features are fully functional and tested, the following architectural enhancements would be prioritized in a long-term production roadmap:

1. **UI & Design System Enhancements**:
   - **Custom Typography & Design Tokens**: Integrate tailored font pairings and expand the CSS variable design token hierarchy to support custom organization-wide branding themes.
   - **Advanced Micro-Interactions**: Incorporate _Framer Motion_ for layout animations during cross-column task reordering and drawer transitions.

2. **Real-Time Push Architecture**:
   - Transition from HTTP polling to **WebSockets** or **Server-Sent Events (SSE)** via a real-time gateway (e.g., Socket.io or AWS API Gateway WebSocket) to enable collaborative multiplayer board presence (live cursor tracking and concurrent task updates).

3. **Isolated Component Catalog & E2E Testing**:
   - **Storybook Integration**: Build an isolated Storybook workspace documenting every design system component variant, state, and interaction.
   - **Automated Accessibility & E2E Tests**: Integrate _axe-core_ for CI-automated WCAG 2.1 AA audits and _Playwright_ for multi-browser end-to-end workflow validation.

4. **Advanced Analytics & Reporting**:
   - **Custom Date Filtering & Exporting**: Add date range pickers and PDF/PNG chart export utilities for sprint review presentations.
   - **Sprint Burndown & Predictive Velocity**: Historical trend regression to forecast sprint completion probability based on past velocity.

5. **Multi-Tenant Collaboration & Role-Based Access Control (RBAC)**:
   - Introduce granular permissions (Admin, Scrum Master, Developer, Viewer) to govern task deletion, sprint lifecycle management, and board configuration.
