# CourseSync Frontend

React + TypeScript frontend for CourseSync, a full-stack assignment tracker with a monthly calendar view.

## Tech Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **HTTP client:** Axios

## Getting Started

### Prerequisites
- Node.js 18+
- CourseSync backend running on `http://localhost:3001`

### Setup

```bash
npm install
npm start
```

App runs on `http://localhost:3000`. API requests to `/api` are proxied to the backend automatically via the `proxy` field in `package.json`.

## Features

- Monthly calendar view with assignments displayed on each day
- Color-coded by course
- Priority indicators (high / medium / low)
- Click any day to see its assignments in the sidebar
- Add assignments via modal — picks up the clicked date automatically
- Mark assignments complete/incomplete inline
- Delete assignments

## Project Structure

```
src/
├── App.tsx                     Root component, layout and state orchestration
├── types/
│   └── index.ts                TypeScript interfaces (Course, Assignment, CalendarDay)
├── api/
│   └── index.ts                Axios API client — all backend calls in one place
├── hooks/
│   └── useAssignments.ts       Custom hook managing assignment state and operations
├── utils/
│   └── calendar.ts             Calendar grid builder, date formatting helpers
└── components/
    ├── CalendarGrid.tsx         6-week calendar grid with assignment dots
    ├── DayPanel.tsx             Sidebar showing assignments for the selected day
    └── AssignmentModal.tsx      Modal form for adding a new assignment
```

## Key Design Decisions

**Month-scoped fetching** — assignments are fetched with a `?month=YYYY-MM` query param rather than loading everything upfront. Keeps the initial load fast as the dataset grows. Navigating to a new month triggers a fresh fetch.

**Custom hook** — all assignment state (fetching, adding, toggling, deleting) lives in `useAssignments`. Keeps `App.tsx` focused on layout and makes the data logic easy to follow and test independently.

**Optimistic local state** — after creating or deleting an assignment, local state updates immediately without waiting for a refetch, so the UI feels instant.

## Component Overview

### `CalendarGrid`
Renders a 42-cell (6×7) grid built by `buildCalendarGrid()` in `utils/calendar.ts`. Each cell shows up to 3 assignment pills color-coded by course, with a "+N more" label if there are more. Today's date gets a blue circle. Clicking a cell sets the selected date.

### `DayPanel`
Sidebar that shows all assignments for the selected day, split into pending and completed sections. Inline checkbox to toggle completion, delete button per assignment, and an Add button that pre-fills the modal with the selected date.

### `AssignmentModal`
Controlled form with title, course dropdown, due date, priority, and optional notes. Validates required fields before submitting. Closes on save or cancel.

### `useAssignments`
Fetches assignments from the backend keyed on the current `month` string. Exposes `addAssignment`, `toggleComplete`, and `removeAssignment` — each updates local state immediately after the API call succeeds.
