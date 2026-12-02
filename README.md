# Project 2: Playable TypeScript Game (treasure hunt)

A small browser game written in TypeScript. The player moves across a 3×3 board from the start cell
to the exit, collecting a treasure on the way. The game is won by reaching the exit while holding the
treasure, and lost when the moves run out first.

The route is **treasure** (set in `src/genre.ts`). The supplied game-data API, event collector and
release tools come from the course starter; the game rules, models, API loader and page logic are the
parts written for this project.

## Requirements

- Node.js 22 or newer
- npm
- Playwright Chromium for the browser checks (`npx playwright install chromium`, plus
  `npx playwright install chromium-headless-shell` on Playwright 1.61)
- Python 3 (only for the release tool)

## Setup

```bash
npm ci
npm run check:boot      # build and confirm the scaffold boots
```

## Run the game

```bash
npm start               # builds, then serves http://127.0.0.1:4182
```

Open the page, press **Start**, and use the North / East / South / West buttons. **Restart** begins a
fresh game with a new run ID. **Reload game data** requests the game data again.

To see the failure handling, stop the server and start it with a fault:

```bash
npm start -- --fault=http         # the data request returns HTTP 503
npm start -- --fault=malformed    # the data response is broken JSON
npm start -- --fault=unexpected   # the data response is a different definition
npm start -- --fault=slow         # the data response is delayed
npm start -- --collector=down     # event recording fails
```

## Tests

| Command | What it checks |
|---|---|
| `npm run check:rules` | Builds, then runs the contract fixtures (`tests/fixtures.test.mjs`) and the learner regression (`tests/learner.test.mjs`) |
| `npm run check:browser` | Runs the Playwright checks for the page lifecycle, request failures and the event view |
| `npm test` | Runs both of the above |

Last result: `npm run check:rules` gives 14 passing and 6 skipped (the range fixtures are skipped
because the route is treasure). The browser checks give 10 passing.

## Project layout

| Path | Contents |
|---|---|
| `src/models.ts` | Game state, the move action, the four directions and the rule result, with the invariants written as comments |
| `src/rules.ts` | `initialState`, `evaluate` (action, constraint, progress and completion logic) and `isFinished` |
| `src/api.ts` | Loads the game data and separates HTTP, JSON and definition failures |
| `src/app.ts` | Connects the page: start, play, restart, reload, painting the state, and recording events |
| `src/genre.ts` | Chooses the route (`treasure`) |
| `src/supplied/` | Course-supplied page controls, rendering, config guard and event helper (not edited) |
| `tests/fixtures.test.mjs` | Runs the shared fixtures F01–F11 (and R01–R05B for the range route) |
| `tests/learner.test.mjs` | Regression for stepping back onto a collected treasure, which must not score again |
| `tests/browser/` | Playwright checks for the lifecycle, request failures and event view |
| `fixtures/` | Contract fixtures and the reference definitions |
| `server/` | Local host for the page, the game-data routes, the event collector and `/healthz` |
| `tools/` | Boot check, release packing and verification, and recovery |
| `evidence.md` | Evidence card for the project (observations, debugging record, release record) |

## Rules at a glance

- The board is 3×3. The player starts at (0,0) with 6 moves.
- An accepted move costs one move. Moving off the board gives `EDGE`, and moving into the wall at (1,1)
  gives `WALL`. Both leave the state unchanged.
- Stepping onto the treasure at (2,0) adds 10 points, once.
- Reaching the exit (2,2) while holding the treasure sets the status to `won`. This is checked before the
  zero-move loss. Reaching the exit without the treasure does not win.
- Running out of moves without winning sets the status to `lost`.
- After a win or loss, every action is rejected with `GAME_COMPLETE`. An unknown direction is rejected
  with `INVALID_ACTION`.

## Release

The release is packed and verified locally:

```bash
npm test
python3 tools/release.py pack ../releases/playable-01
python3 tools/release.py verify ../releases/playable-01
python3 ../releases/playable-01/serve.py          # serves on http://127.0.0.1:4182
```

In a second terminal, run the browser checks against the running release:

```bash
P2_URL=http://127.0.0.1:4182 npm run check:browser
```

This is a local release for the course. It is not a cloud or BP deployment.

## Evidence

[`evidence.md`](evidence.md) records the results of each acceptance criterion, marking which parts were
run by the assistant and which are the learner's own work.
