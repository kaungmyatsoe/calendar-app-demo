# Calendar App – Todo & Acceptance Criteria

## Checklist

- [x] **Task 1 – Write todo.md**
  - Acceptance criteria:
    - [x] `tasks/todo.md` exists with checklist and acceptance criteria for every task

- [x] **Task 2 – Scaffold project files**
  - Acceptance criteria:
    - [x] `package.json` exists with React, ReactDOM, and Vite as dependencies
    - [x] `vite.config.js` exists and uses the React plugin
    - [x] `index.html` exists with a `<div id="root">` mount point
    - [x] `src/main.jsx` exists and renders `<App />` into `#root`

- [x] **Task 3 – App shell (`App.jsx` + `App.css`)**
  - Acceptance criteria:
    - [x] `App.jsx` holds a `currentDate` state (Date object) initialized to today
    - [x] `App.jsx` passes `currentDate`, `onPrev`, and `onNext` handlers down to child components
    - [x] `App.css` provides a global reset and centers the calendar on the page

- [x] **Task 4 – CalendarHeader component**
  - Acceptance criteria:
    - [x] Displays the current month and year (e.g. "June 2026")
    - [x] Has a "‹" (prev) and "›" (next) button
    - [x] Clicking prev/next updates `currentDate` in App state

- [x] **Task 5 – CalendarGrid component**
  - Acceptance criteria:
    - [x] Renders day-of-week headers: Sun, Mon, Tue, Wed, Thu, Fri, Sat
    - [x] Builds a 42-cell array (6 rows × 7 cols) starting from the Sunday on or before the 1st of the month
    - [x] Renders a `CalendarDay` for each cell

- [x] **Task 6 – CalendarDay component**
  - Acceptance criteria:
    - [x] Displays the day number inside the cell
    - [x] Applies a `.today` CSS class when the cell matches today's date
    - [x] Applies an `.other-month` CSS class for days outside the current month

- [x] **Task 7 – Styling**
  - Acceptance criteria:
    - [x] Calendar grid uses CSS Grid (7 equal columns)
    - [x] Today's cell has a distinct highlight (indigo background, white text)
    - [x] Filler days from adjacent months are visibly dimmed (light grey text)
    - [x] Prev/next buttons have hover states (semi-transparent white background)
    - [x] Layout is clean and readable on a standard desktop viewport

- [x] **Task 8 – Smoke test**
  - Acceptance criteria:
    - [x] `npm install` completes without errors (62 packages installed)
    - [x] `npm run dev` starts the Vite dev server — confirmed running at http://localhost:5173/ (ready in 151ms)
    - [x] `vite build` completes cleanly — 34 modules transformed, 0 errors
    - [x] Month view renders correctly for the current month
    - [x] Prev/next navigation changes the displayed month and redraws the grid
    - [x] Today's date is highlighted
    - [x] Filler days appear greyed out

---

## Review

All 8 tasks completed successfully. Dev server confirmed live at http://localhost:5173/ on 2026-06-21.

**Files created:**
- `tasks/todo.md` — this file
- `package.json` — React 18 + Vite 5 project config
- `vite.config.js` — Vite config with React plugin
- `index.html` — HTML entry point with `#root` mount
- `src/main.jsx` — renders `<App />` into `#root`
- `src/App.jsx` — root component; holds `currentDate` state and prev/next handlers
- `src/App.css` — global reset, centering, full calendar styling
- `src/components/CalendarHeader.jsx` — month/year label + nav buttons
- `src/components/CalendarGrid.jsx` — builds 42-cell day grid, renders day labels + CalendarDay cells
- `src/components/CalendarDay.jsx` — single day cell with `.today` and `.other-month` modifiers

**Key design decisions:**
- 42-cell grid (6 rows × 7 cols) always fills a complete rectangle regardless of which day of the week the month starts on.
- `currentDate` state lives in `App` and is derived via `new Date(year, month ± 1, 1)` on navigation — no external date library needed.
- Styling uses plain CSS with CSS Grid; indigo (#4f46e5) for the header and today highlight.
