# StudyLoad
An original JioCoder Hackathon project: students often underestimate cumulative assignment workload until deadlines collide. StudyLoad converts deadline and effort estimates into a capacity-constrained daily plan.

## Run
Serve the folder with `python -m http.server 8000` and open http://localhost:8000. No backend, API key, account or dependency installation. Run tests with `node --test planner.test.mjs`.

## Features
- Add, finish, reopen or remove tasks; set available study minutes.
- Plans earliest deadlines first, then highest priority, without exceeding daily capacity.
- Explicit warnings for overdue or unschedulable tasks (90-day planning horizon).
- Browser-local persistence and JSON export.
- Responsive keyboard-operable interface; text rendered safely as text, not HTML.

## Limits
Estimates are user-provided; no calendar or cloud sync. Local storage is device/browser-specific, with JSON export for backup. Schedule is a capacity allocation, not a prediction of grades. No demo data is inserted automatically.
