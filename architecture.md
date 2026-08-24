# SprintDesk Architecture Document

## Overview

SprintDesk is a production-oriented Sprint Management Dashboard built with React, TypeScript, Zustand, TanStack Query, Tailwind CSS, and DnD Kit.

The application enables software teams to:

- Authenticate securely
- Manage sprint tasks through a Kanban board
- Track sprint analytics
- Receive real-time notifications
- Use a reusable design system
- Work across desktop and mobile devices

---

# Tech Stack

| Layer        | Technology                     |
| ------------ | ------------------------------ |
| Frontend     | React 18                       |
| Language     | TypeScript (Strict Mode)       |
| Build Tool   | Vite                           |
| Routing      | React Router v6                |
| Server State | TanStack Query v5              |
| Client State | Zustand                        |
| Styling      | Tailwind CSS                   |
| Drag & Drop  | @dnd-kit/core                  |
| Charts       | Recharts                       |
| Testing      | Vitest + React Testing Library |

---

# Application Architecture

```text
UI Components
      │
      ▼
Feature Hooks
      │
      ▼
React Query / Zustand
      │
      ▼
Service Layer
      │
      ▼
API Client
      │
      ▼
Mock Data / External APIs
```

The UI layer never communicates directly with APIs.

All data access is centralized through dedicated service modules.

---

# Folder Structure

```text
src
│
├── app
│   └── router
│
├── components
│   ├── ui
│   └── layout
│
├── features
│   ├── auth
│   ├── board
│   ├── analytics
│   └── notifications
│
├── api
├── hooks
├── stores
├── services
├── types
├── utils
└── tests
```

Feature modules contain their own components, hooks, services, and logic.

This structure improves scalability and maintainability.

---

# State Management Strategy

## TanStack Query

Used for server state:

- Authentication requests
- Notification polling
- Loading states
- Error states
- Caching
- Refetching

## Zustand

Used for application state:

- Authentication state
- Board state
- Notifications
- Theme preferences

## Local State

Used for:

- Form inputs
- Modal visibility
- Temporary UI interactions

---

# Authentication Flow

```text
Login Form
     │
     ▼
DummyJSON Login API
     │
     ▼
Access Token (Memory)
Refresh Token (Local Storage)
     │
     ▼
Protected Routes
```

### Token Refresh

```text
401 Response
     │
     ▼
Refresh Token Request
     │
     ▼
New Access Token
     │
     ▼
Retry Original Request
```

---

# Kanban Board Architecture

The board contains four workflow columns:

- Backlog
- In Progress
- Review
- Done

Features:

- Drag and drop reordering
- Cross-column movement
- Task creation
- Task deletion
- Task editing
- Comments
- Persistence using Zustand

---

# Analytics Architecture

Analytics are derived from board state.

```text
Board State
     │
     ▼
Analytics Service
     │
     ▼
Chart Data
     │
     ▼
Recharts Components
```

Charts update automatically whenever board data changes.

Implemented Charts:

- Sprint Velocity
- Task Status Distribution
- Priority Breakdown
- Completion Trend

---

# Notification System

Notification polling uses JSONPlaceholder.

```text
Polling Endpoint
     │
     ▼
React Query
     │
     ▼
Notification Store
     │
     ▼
Bell / Drawer / Toast
```

Features:

- Unread count
- Read state
- Mark all read
- Pagination
- Page Visibility API support

---

# Design System

Custom reusable components:

- Button
- Input
- Select
- Modal
- Toast
- DataTable
- Skeleton

All components are:

- Reusable
- Accessible
- Responsive
- Tailwind-based

No external UI library is used.

---

# Routing Structure

| Route      | Description      |
| ---------- | ---------------- |
| /login     | Authentication   |
| /dashboard | Overview         |
| /board     | Sprint Board     |
| /analytics | Sprint Analytics |

Protected routes require authentication.

---

# Performance Optimizations

Implemented optimizations:

- Route-level code splitting
- React.lazy
- Suspense boundaries
- React.memo
- useMemo where appropriate
- useCallback where appropriate
- Query caching
- Zustand selectors

---

# Accessibility

Implemented accessibility features:

- Keyboard navigation
- ARIA attributes
- Form labels
- Focus management
- Modal focus trapping
- Semantic HTML

---

# Testing Strategy

Tools:

- Vitest
- React Testing Library

Covered Areas:

- Authentication interceptor
- Board store
- Notification store
- Notification services
- Analytics services
- Design system components
- Toast functionality

Total Test Results:

- 56 / 56 Passing

---

# Deployment

The application is deployed using Vercel.

Additional SPA rewrite configuration ensures route refreshes work correctly for:

- /dashboard
- /board
- /analytics
- /login

---

# Future Enhancements

Potential future improvements:

- Storybook integration
- axe-core accessibility testing
- WebSocket notifications
- Advanced analytics exports
- Role-based access control
