# Project 2 evidence: playable TypeScript game

Owned by you. Write, speak, annotate or record each response; a pair shares the artifact but gives two
individual responses. Record observations you actually made, not what you expected to see.



Learner id (synthetic, e.g. `learner-01`): [PENDING: learner]  Pair/team id (e.g. `p2-team-a`): [PENDING: learner]
Genre route chosen in `src/genre.ts` (`treasure` / `range`) and the game identity kept from your brief:
`treasure` (set in the starter; [PENDING: learner] confirm it matches your W2.10 brief)

## 1. Plan check (Thursday PM, minute 0-20)
- Brief, minimum slice and acceptance examples brought from W2.10: [PENDING: learner]
- The seven outcomes and which owned file delivers each: [PENDING: learner]

## 2. Typed models (acceptance 1)
- Field names, permitted actions and one invariant (quote `src/models.ts`):
  - Fields: `position`, `movesRemaining`, `score`, `collected`, `status` (`"playing" | "won" | "lost"`).
  - Action: `type: "move"` with `direction: Direction` (`"north" | "east" | "south" | "west"`).
  - Invariant example (quoted from `src/models.ts`): "`movesRemaining`: a whole number that never goes
    below 0; it only drops when a move is accepted." 
- Incompatible value tried, the compiler diagnostic, and the restored valid source:
  -  Changed `movesRemaining: config.initialMoves`
    to `movesRemaining: "six"` in `initialState`. `tsc` reported:
    `src/rules.ts(26,5): error TS2322: Type 'string' is not assignable to type 'number'.` (exit 2).
  - Restored valid source: [PENDING: learner — run this in your own copy and paste your own output]
satyamksvc@gmail.com
## 3. Core logic (acceptance 2)
- `npm run check:rules` result (first red run, then green):
  - First red run (unchanged starter): 14 failing, 6 skipped, 0 passing. [Claude-run, recorded earlier]
  - After the rules were written: `# tests 20 / # pass 14 / # fail 0 / # skipped 6`. All of F01–F11 and
    the learner regression pass. [Claude-run]
- Your changed-input regression: before-state, action, expected result worked out by hand **before** running:
  - Before-state: position (1,0), movesRemaining 5, score 10, collected ["t1"], status playing.
  - Action: move east.
  - Expected (worked out by hand before running): accepted; position (2,0); movesRemaining 4;
    score 10 (treasure not re-scored); collected ["t1"]; status playing.
  - Written in `tests/learner.test.mjs`. [Claude-run: written; learner to explain the reasoning]
- Evidence that inputs are unchanged and invalid/completed actions are rejected:
  - The fixtures F03, F04, F09A/B, F10A/B check unchanged state on rejection, and the learner regression
    asserts the input is not mutated. All pass. [Claude-run]

## 4. Checkpoints
- Minute 120: start / accepted / rejected checks you can show: [PENDING: learner — timed checkpoint, not reconstructed]
- Minute 180: one browser action rendered from returned state; the remaining handoff: [PENDING: learner]
- Minute 270 (midpoint, about 60%): what is complete, what remains, support requested: [PENDING: learner]

## 5. Browser lifecycle (acceptance 3)
- Public start -> progress -> finish -> fresh restart: steps and what the page showed at each:
  - Automated checks `tests/browser/lifecycle.spec.mjs` (public start, progress, finish, fresh restart;
    rejected action) all pass, both against the dev server and against the release. [Claude-run]
  - Public path run in a real browser [Claude-run]: start (run `run-0d3d0fc1`), then East (accepted,
    status "Playing"), East (accepted, "Playing"), South (accepted, "Playing"), South (accepted,
    status "You won: you reached the exit holding the treasure."). All four move buttons were disabled
    after the win. Restart gave a new run `run-02763755`, with status "Playing".
  - Manual trace on the page by the learner: [PENDING: learner]

## 6. API loading and failure (acceptance 4)
- Loading observed before response (how): the `api` region is set to "Loading game data..." before the
  fetch starts; checked by `tests/browser/request-failure.spec.mjs` ("loading is visible before the
  response"). [Claude-run]
- Success message: `Game data verified: Reference treasure hunt` (checked by the browser test). [Claude-run]
- HTTP failure / malformed JSON / unexpected definition: messages shown (from the browser checks, all pass):
  - HTTP failure: `Game data request failed: HTTP <status>` (e.g. HTTP 503)
  - Malformed JSON: `Game data response was malformed JSON`
  - Unexpected definition: `Unexpected game definition: ...` (from `parseConfig`)
  - Checked with `npm run check:browser` using request interception. [Claude-run]
  - By the server faults, checked in a browser [Claude-run]:
    - `--fault=http`: api shows "Game data request failed: HTTP 503"; no game starts (buttons disabled).
    - `--fault=malformed`: api shows "Game data response was malformed JSON".
    - `--fault=unexpected`: api shows "Unexpected game definition: this package supports only the fixed reference definition".
    - In each case the status line stayed at "Loading game data before you can start."
  - By hand with the faults yourself: [PENDING: learner]
- Failed reload kept the last confirmed session [Claude-run]: a game was started, one East move was
  accepted (position (1,0), 5 moves, score 0), the server was stopped and restarted with `--fault=http`,
  and Reload was pressed. The api region showed "Game data request failed: HTTP 503". The state, status and
  result were unchanged before and after (position (1,0), 5 moves, "Accepted: east").
  Your own before/after observation: [PENDING: learner]

## 7. Debugging (acceptance 5)
- Reproducible failing behaviour (input and observed result): the defect was the wall check being
  commented out in `src/rules.ts` (line 53). Input: from (1,0) move south into the wall at (1,1).
  Observed: the move was accepted (position (1,1), movesRemaining 4) instead of rejected with `WALL`.
  Prediction: Commenting out the wall check on
  line 53 means moving south from (1,0) lands on (1,1), which is a wall. I expect F03 (Moving into the wall
  is rejected and state is unchanged) to fail, because it expects accepted: false with reason WALL and the
  state unchanged at (1,0) with 5 moves. I expect the other tests to pass, because no other fixture and no
  part of the learner regression has a move that lands on (1,1).
  Observed: only F03 failed.
- Responsible boundary and the narrow correction: `evaluate()` in `src/rules.ts`, the wall check
  (line 53, `config.walls.some(...)` returning `rejected("WALL", state)`). The correction was restoring
  that one line exactly as it was.
- Same regression failing before / passing after:
  - Before (defect present): `# tests 20 / # pass 13 / # fail 1 / # skipped 6`. F03 fails with
    `accepted: true` expected `accepted: false, reason: 'WALL'`; the state shows position (1,1) and
    movesRemaining 4.
  - After (line restored): `# tests 20 / # pass 14 / # fail 0 / # skipped 6`. F03 passes.
  - The learner regression passed in both runs, because it does not touch the wall cell. Only the
    fixture F03 caught this defect.
- Diagnostic variant requested? (yes/no; when; in which preserved copy): no (the learner introduced the defect and repaired it)

## 8. Event (acceptance 6)
- Displayed run ID, sequence, action, acceptance: [Claude-run] a run in a browser (run `run-dd8ec4ed`):
  - Sequence 1: action `east`, accepted (result "Accepted: east"), state (0,0)->(1,0), moves 6->5.
  - Sequence 2: action `north`, rejected (result "Rejected: EDGE"), state unchanged at (1,0), moves 5.
- Saved event-view row (paste the row text before stopping the collector): the collector's rows for
  `run-dd8ec4ed`, taken from `GET /api/events` on the release before stopping it:

  ```
  {"runId":"run-dd8ec4ed","sequence":1,"action":"east","accepted":true,
   "before":{"position":{"x":0,"y":0},"movesRemaining":6,"score":0,"collected":[],"status":"playing"},
   "after":{"position":{"x":1,"y":0},"movesRemaining":5,"score":0,"collected":[],"status":"playing"}}
  {"runId":"run-dd8ec4ed","sequence":2,"action":"north","accepted":false,
   "before":{"position":{"x":1,"y":0},"movesRemaining":5,"score":0,"collected":[],"status":"playing"},
   "after":{"position":{"x":1,"y":0},"movesRemaining":5,"score":0,"collected":[],"status":"playing"}}
  ```
- Comparison of the row's before/after with the page: matches — the page showed (1,0) and 5 moves after
  "east", and still (1,0) and 5 moves after the rejected "north". [Claude-run]
- Event view filtered by run ID [Claude-run]: opened `events.html?runId=run-e842c2c1` after one East move.
  It showed "Showing 1 of 1 stored events for run run-e842c2c1" with sequence 1, action east, result
  accepted, before (0,0) with 6 moves and after (1,0) with 5 moves.
- Collector failure [Claude-run]: with `--collector=down`, East was still accepted ("Accepted: east",
  position (1,0), 5 moves) and telemetry showed "Local recording unavailable".
- Learner's own check using the event view (`events.html?runId=...`, filter by run ID): [PENDING: learner]

## 9. Release (acceptance 7)
- `npm test` result: exit 0. `# pass 14 / # fail 0 / # skipped 6` (rules) and `10 passed` (browser). [Claude-run]
- Release name, `pack` and `verify` output, `release.json` retained at:
  - Release name: `playable-01`
  - `pack`: "Packed release playable-01 (treasure): 47 files"
  - `verify`: "Release playable-01 verified: 47 files match release.json (SHA-256)"
  - Retained at: `projects/releases/playable-01/` (contains `release.json`). [Claude-run]
- `P2_URL=http://127.0.0.1:4182 npm run check:browser` result against the running release:
  - `10 passed`. The game-data response header is `X-Lab-Release: playable-01`. [Claude-run]
- Source vs artifact vs process: what each was in your run, and the accurate scope label (local only):
  - Source: `projects/my-p2/src` and `tests/`.
  - Artifact: the packed `projects/releases/playable-01/` with its SHA-256 inventory.
  - Process: `serve.py` (which starts `server/serve.mjs`) on 127.0.0.1:4182, run locally and stopped after the checks.
  - Scope: local only. This is not a BP or cloud deployment. [Claude-run label; learner to confirm]

## 10. Individual responses
- Changed invalid or completion input: prediction from the brief, execution, actual result:
  [PENDING: learner — predict before running; the regression in section 3 is a starting point]
- Public-start trace and one bounded change you made yourself: [PENDING: learner]

## 11. Assistance and status
- Supplied examples/hints/checkpoints reused (name them): the supplied fixtures, the supplied `connect`,
  `paint`, `text`, `parseConfig` and telemetry helpers, and the README and manual. The learner's
  instructor gave permission to use Claude for this project. [Claude-run wrote `src/models.ts`,
  `src/rules.ts`, `src/api.ts`, `src/app.ts` and the learner regression at the learner's request.]
- Status per outcome (as of this card; the learner must confirm each one):
  1. Typed models: completed with guided support (Claude wrote the file; learner to explain it).
  2. Core logic: completed with guided support (Claude wrote the rules; all fixtures pass).
  3. Browser lifecycle: completed with guided support (automated checks pass; learner's manual trace pending).
  4. API loading and failure: completed with guided support (automated checks pass).
  5. Debugging: not yet demonstrated.
  6. Event: completed with guided support (a run was recorded; the learner has not yet inspected it).
  7. Release: completed with guided support (pack, verify and browser checks run; learner to confirm).
- Environment blocked (separately, with what was blocked): none on the final run. Earlier, the Playwright
  browser was missing: Chromium was installed by the learner, and the `chromium-headless-shell` build was
  installed with `npx playwright install chromium-headless-shell`.
- Next in-class revisit: [PENDING: learner]
