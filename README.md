# MuscleAtlas

An installable, mobile-first training atlas, written in standards-based ES modules, HTML, CSS and SVG. The Workouts tab generates editable plans by split, goal, available equipment, session length number of workouts, and exercises per workout; Programs also includes fixed templates. Selected exercises have side-by-side technique reference poses. No third-party runtime dependency, backend, sign-in, ads or tracking. The deployment pipeline builds and tests on GitHub Actions.

## Local development

Requires Node 22+ and Python 3 for the local preview. Run `npm test`, `npm run build`, then `npm run preview`. Open http://localhost:4173. Serving the source directly is not equivalent to a production build because the service worker is versioned at build time.

## Deployment

The `.github/workflows/pages.yml` workflow tests and creates the deploy artifact. In the owner-approved GitHub repository, choose GitHub Actions in Settings → Pages and push to `main`. Pages requires an eligible repository. GitHub Free Pages requires a public source repository; do not make a private repository public without approval. If the owner chooses a separate free static provider, deploy `dist/` with `npm run build`; no environment variables or server functions are required. Verify the real HTTPS URL, the service worker scope under the repository path, and install from Safari on a physical iPhone before making a native-device claim.

## Data and privacy

Workout plans, actual sets, preferences and history are local to the current browser origin. No cloud sync. Export a JSON backup in Settings before clearing storage, changing browsers or moving to a new hosting URL. Import validates the schema and asks before replacing the current database. Plan loads and record loads are in pounds. Repetitions and timed sets are kept separate. Load volume is the sum of each recorded set’s reps × external weight. It excludes timed holds and unweighted training. It is not a complete measure of training stimulus.

The application shell, catalog, anatomy and original animations cache after first successful online use. Release-specific asset paths prevent an older active worker from serving stale scripts after an online reload. A waiting worker offers an explicit Reload app control so draft edits are never interrupted by an automatic refresh. Licensed third-party videos are streamed and need an internet connection. Exercise records without a verified animation/video show written instruction only. See [catalog and media attribution](docs/CATALOG.md).

## Maintenance

- Test before publishing; use the pull request workflow for changes.
- Recheck third-party video availability and rights before expanding the media catalog.
- Keep origin stable to preserve saved workouts and tell users to export before any hosting migration.
- Preserve backward-compatible backup fixtures when changing the storage schema.
- Track outstanding release checks in [the project roadmap](docs/ROADMAP.md).
