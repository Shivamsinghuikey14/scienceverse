# Local validation — 5.0.0

- npm test: 17/17 passed, including atom-coaching checks, ideal series/parallel/open circuits, purpose-specific separation, cell identification and live worked readouts.
- npm run format:check: all matched source and test files passed.
- npm run build: production bundle generated successfully. Vite reports a JavaScript chunk size warning (~1.29 MB uncompressed; ~370 KB gzip), so future lazy-loading and cross-device profiling are recommended.
- Headless Chromium with software WebGL against the production preview: all 29 chapter playground routes rendered a canvas and notebook; zero uncaught JavaScript page errors.
- Verified sample interactions: incorrect hydrogen identity feedback; complete oxygen atom; particle inspector selection and pause/resume controls; plant-cell switch, chloroplast and mitochondria explanations, identification challenge; separation mismatch and filtration, distillation, chromatography progress; parallel circuit current/power and open circuit; longitudinal wave explanatory feedback; forces; water boiling; quadratic roots.
- At 390 px viewport, the cell playground did not horizontally overflow.
- Visually inspected desktop captures of the dashboard, atom builder, plant cell, filtration, distillation, circuit, waves and force cart.

These are selected model and UI tests, not an exhaustive scientific, accessibility or security audit. Software WebGL verifies that the scenes render, not a comparative frame-rate benchmark. The supplied reference project was reviewed at source level; no FPS comparison has been measured.
