# ScienceVerse 5.0 — Simulation Studio

A local React/Three.js STEM experiment application, intended for teacher-led exploration and student practice. Version 5 retains all 29 existing chapters and the Creation Studio, while improving the mechanics of the 3D playgrounds and explanations. It adds physical reflection lighting, selectable structures, clearer state-dependent feedback, custom apparatus, and new live calculation readouts.

## Run in VS Code
1. Install Node.js 22 LTS and unpack the ZIP.
2. Open the `scienceverse` directory in Visual Studio Code.
3. Run `npm ci` then `npm run dev`.
4. Visit the localhost address displayed by Vite (usually http://localhost:5173).
5. `npm test` runs automated model tests. `npm run build` creates `dist/`; `npm run preview` serves it.
6. `npm run format:check` checks source formatting. `npm run format` formats source and tests.

No API key or remote server is needed for the core local playgrounds. The installation needs dependency access and optional resource links need an internet connection. Use a WebGL-capable browser and a recent computer for smooth scenes.

## Demonstration journey

- Overview → Creation studio → **Atomic foundry**: use plus/minus or numeric input to construct a model. Eight missions cover neutral atoms, an isotope and ions. Click moving electrons or nucleons to inspect their role; three separate checks explain identity, mass number and charge, with the exact model correction. The first-20 atom atlas can also load reference examples. The full periodic table is linked to the Royal Society of Chemistry. 
- **Molecule architect**: add H, O, C or N model atoms; select two spheres or list entries; choose bond order; connect them. Try a double bond with hydrogen to see the capacity error. Construct a water model, compare other reference molecules and explore molecular, ionic and metallic structure models in the material bench.
- **Matter & energy laboratory**: add/remove energy from a near-equilibrium model of pure water at 1 atm, observe solid/liquid/vapour fractions, compare heating curve plateaus; switch to an ideal-gas chamber to vary amount, volume and absolute temperature; inspect a simple pair-potential model of attractive and repulsive forces.
- **Maths quadratic studio**: change coefficients, inspect roots and turning point, factorise monic quadratics in a signed area model, and explore an ideal basketball trajectory.
- **Cell explorer**: rotate plant and animal cutaways, select individual organelles in the scene or the keyboard-accessible list, and solve six identification questions.
- **Separation laboratory**: select a virtual investigation, compare four distinct 3D apparatus models, advance or pause their illustrated progress and analyse why the chosen method does or does not meet the goal.
- **Physics test bench**: compare single, series, parallel and broken circuits with moving current markers and calculated branch power; observe transverse and longitudinal waves or signed resultant-force cart motion.
- **Other chapter laboratories**: adjustable model, measurements, controlled variable investigation, chapter quiz and exportable prediction/conclusion notebook. Each student can record settings manually or calculate a fixed-other-variables five-trial sweep where numeric controls are supported.
- **Resources**: opt-in links to learning videos, simulations and free web textbooks from Khan Academy, NASA, the Royal Society of Chemistry, PhET and OpenStax. These remain with the external provider and are not bundled.
- **Study assistant**: local authored-content retrieval, not a trained generative AI model.

## Structure

```
src/
  App.jsx                   routes and component composition
  core/                     catalog and workspace state
  layout/                   sidebar and top bar
  pages/                    dashboard, catalog, chapters, playground routing
  data/
    curriculum.js           subject and chapter inventory
    experiments.js          registry
    subjects/               chemistry, physics, biology, maths configs
                            and shared model/schema helpers
  components/
    lab/                    controlled investigation and live readouts
    study/                  chapter cards, quiz, assistant
    three/                  shared primitives and subject-specific legacy scenes
    Scene.jsx               shared 3D rendering stage
  features/
    chemistry/              particle, atom, molecule and material rooms;
                            mathematical model functions and feature CSS
    biology/                interactive cell model, named structures, challenges
    physics/                ideal circuit calculations, model and display CSS
    maths/                  equation solver, factor workshop, ball flight
    notebook/               local lab notebook and CSV export
    resources/              optional external learning library
  styles/                   foundational, workspace, library, lesson, lab,
                            assistant and responsive styles
tests/                      automated scientific and curriculum assertions
docs/                       model scope and source/readme notes
```

## Scientific and product boundaries

Models are original procedural, shaded 3D teaching visualisations rather than photorealistic instrument scans or full particle dynamics. The water curve uses approximate heat capacities and latent heats. Water animation shows representative molecules, not computational chemistry, collision analysis or actual sample quantities. The gas readout uses the ideal gas law independently of the on-screen motion. The pair-potential experiment uses dimensionless values. The atom shell model covers the first 20 elements and uses schematic shells, not literal orbits; arbitrary atom counts are not a guarantee of nuclear stability. The molecule builder checks typical bonding capacities and four selected structures, not general chemical stability; it provides no chemical synthesis instructions. Biology and legacy labs include qualitative or idealised models. All experiments are virtual.

This remains an institution-demo local product, not a full encyclopaedia, exam-board-accredited course, or commercial SaaS. It does not reproduce every chapter or exercise in the referenced books. Student accounts, school access control, data governance, teacher assignment tools, curriculum/licensing review, accessibility audit and deployment remain to be done. See CURRICULUM_SCOPE.md and docs/MODELS.md.
