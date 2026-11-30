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
  - One another example of Invariant (quoted from `src/models.ts`): "`collected`: Teasure can only be collected once during the entire game." 

- Incompatible value tried, the compiler diagnostic, and the restored valid source:
  -  Changed `movesRemaining: config.initialMoves`
    to `movesRemaining: "six"` in `initialState`. `tsc` reported:
    `src/rules.ts(26,5): error TS2322: Type 'string' is not assignable to type 'number'.` (exit 2).
    ![Compiler Error Evidence](images/p2-1.png)

    

## 3. Core logic (acceptance 2)
- `npm run check:rules` result (first red run, then green):
  - First red run (unchanged starter): 14 failing, 6 skipped, 0 passing. 
  - After the rules were written: `# tests 20 / # pass 14 / # fail 0 / # skipped 6`. All of F01–F11 and
    the learner regression pass. 
    ![Final Green Run](images/p2-3.png)
- Your changed-input regression: before-state, action, expected result worked out by hand **before** running:
  - Before-state: position (1,0), movesRemaining 5, score 10, collected ["t1"], status playing.
  - Action: move east.
  - Expected (worked out by hand before running): accepted; position (2,0); movesRemaining 4;
    score 10 (treasure not re-scored); collected ["t1"]; status playing.
  - Written in `tests/learner.test.mjs`. 

   ![Regression Before State and Action](images/p2-4.png)

  ![Regression Expected Result](images/p2-5.png)
    
- Evidence that inputs are unchanged and invalid/completed actions are rejected:
  - Verified by running npm run check:rules, which builds the project and executes tests/fixtures.test.mjs and tests/learner.test.mjs. All the relevant tests passed.
  - Fixtures F03, F04, F09A, F09B, F10A and F10B verify that rejected actions do not change the game state.
  - The learner regression test verifies that evaluate() does not mutate its input state.

## 4. Checkpoints
- Minute 120: start / accepted / rejected checks you can show: 
  - Time checkpoint not recorded.

- Minute 180: one browser action rendered from returned state; the remaining handoff: 
  - Original timed checkpoint not recorded. Browser evidence captured later.
  - Started the game in the browser and clicked the East button.
  - The action was accepted, and the returned state was displayed in the browser.
  - Position changed from (0, 0) to (1, 0).
  - Moves remaining decreased from 6 to 5.
  - The local event view recorded the run ID, action, result, and before/after states.

    ![Browser game after East movement](images/p2-7.png)

    ![Local event view](images/p2-8.png)

- Minute 270 (midpoint, about 60%): what is complete, what remains, support requested: 
  - Current progress, documented later:
    - Complete: TypeScript game rules and core logic.
    - Tested: Supplied fixtures and learner regression test; 14 passed, 0 failed, 6 skipped.
    - Browser: Game starts successfully and an East movement is accepted and displayed.

## 5. Browser lifecycle (acceptance 3)
- Public start -> progress -> finish -> fresh restart: steps and what the page showed at each:
  - Automated checks in tests/browser/lifecycle.spec.mjs cover public start, progress, finish, fresh restart and rejected action. All pass against both the development server and the release.
  - Manual browser trace: Started the game and followed the sequence East → East → South → South.
  - The first three moves were accepted and the game remained in the Playing state.
  - The final South move was accepted and the page displayed: You won: you reached the exit holding the treasure.
  - Final state: position (2, 2), score 10, treasure t1 collected, moves remaining 2, status won.
  - All four movement buttons were disabled after winning.
    ![Browser game after winning](images/p2-9.png)


  - Clicked Restart. A fresh run was created with Run ID run-d7716015.
  - The game returned to position (0, 0), score 0, moves remaining 6, no treasure collected and status playing.
  - All four movement buttons became enabled again.
  ![Browser game after fresh restart](images/p2-10.png)

## 6. API loading and failure (acceptance 4)
- Loading observed before response (how): 
  - Manual HTTP failure check:
  - Started the server using - Manual unexpected definition check:
  - Started the server using `npm start -- --fault=unexpected`.
  - The browser displayed `Unexpected game definition: this package supports only the fixed reference definition`.
  - The game did not start, and movement buttons remained disabled.

  ![Unexpected game definition error](images/p2-13.png)`npm start -- --fault=http`.
  - The browser displayed `Game data request failed: HTTP 503`.
  - The game did not start, the state remained empty, and movement buttons were disabled.
  - Browser console also showed HTTP 503 (Service Unavailable).
  ![HTTP 503 failure in browser and console](images/p2-11.png)

- Manual malformed JSON check:
  - Started the server using `npm start -- --fault=malformed`.
  - Browser displayed `Game data response was malformed JSON`.
  - The game did not start, and movement buttons remained disabled.

  ![Malformed JSON error in browser](images/p2-12.png)

- Manual unexpected definition check:
  - Started the server using `npm start -- --fault=unexpected`.
  - The browser displayed `Unexpected game definition: this package supports only the fixed reference definition`.
  - The game did not start, and movement buttons remained disabled.

  ![Unexpected game definition error](images/p2-13.png)

- Failed reload preserved the last confirmed session:
  - Started the game using the normal server.
  - Clicked East once. The position changed to (1, 0), with 5 moves remaining and score 0.
  - Stopped the normal server and restarted it using `npm start -- --fault=http`.
  - Clicked Reload game data.
  - The API displayed `Game data request failed: HTTP 503`.
  - The existing game state remained unchanged:
    - Position: (1, 0)
    - Moves remaining: 5
    - Score: 0
    - Status: playing
    - Last action: Accepted: east

  ![Failed reload preserves game session](images/p2-15.png)

- Automated browser tests:
  - Ran `npm run check:browser`.
  - Result: 10 tests passed, 0 failed.
  - The tests covered events, restart, collector failure, game lifecycle, rejected actions, API loading, HTTP failure, malformed JSON, unexpected definition and failed reload.

    ![All 10 browser tests passed](images/p2-16.png)


## 7. Debugging (acceptance 5)

- Automated debugging tests:
  - Ran `npm run check:rules` after introducing the defect.
  - Result: 13 passed, 1 failed, 6 skipped.
  - Fixture F03 failed because the wall movement was incorrectly accepted.
  - Restored the wall-check condition in `src/rules.ts`.
  - Ran `npm run check:rules` again.
  - Result: 14 passed, 0 failed, 6 skipped.

    ![Defect Introduced](images/p2-17.png)

    ![Defect introduced and F03 failed](images/p2-18.png)
  - Wall Check Fixed

    ![Wall check restored](images/p2-19.png)

    ![All applicable tests passed after correction](images/p2-20.png)


## 8. Event (acceptance 6)

- Displayed run ID, sequence, action and acceptance:
  - Started a game and performed two actions.
  - Run ID: `run-097ecbac`.
  - Sequence 1: Action `east`, accepted (result: `Accepted: east`).
    - State changed from position (0,0), 6 moves to position (1,0), 5 moves.
  - Sequence 2: Action `south`, rejected (result: `Rejected: EDGE`).
    - State remained unchanged at position (1,0), with 5 moves remaining.

- Saved event-view rows:
  - Opened the Local event view and filtered by Run ID `run-097ecbac`.
  - The event view showed 2 of 10 stored events for this run.
  - Sequence 1 recorded the accepted East action.
  - Sequence 2 recorded the rejected South action.
  - The before and after states matched the browser results.

  ![Filtered event view showing accepted and rejected actions](images/p2-25.png)

- Comparison of event rows with the game page:
  - The accepted East action changed the position from (0,0) to (1,0) and moves remaining from 6 to 5.
  - The rejected South action left the position at (1,0) and moves remaining at 5.
  - The event records matched the game state.

- Collector failure:
  - Started the server using `npm start -- --collector=down`.
  - Started a game and clicked East once.
  - The action was still accepted.
  - Position: (1,0).
  - Moves remaining: 5.
  - Local recording displayed `Local recording unavailable`.
  - Browser console showed `POST /api/events 503 (Service Unavailable)`.
  - The collector failure did not undo the accepted game action.

  ![Game continues when event collector is unavailable](images/p2-24.png)

- Learner's own check using the event view:
  - Opened the Local event view and filtered events using the Run ID.
  - Verified that accepted and rejected actions were displayed with their sequence numbers and before/after states.

  ![Local event view filtered by Run ID](images/p2-23.png)


## 9. Release (acceptance 7)

- `npm test` result:
  - TypeScript build completed successfully.
  - Rules tests: 20 total, 14 passed, 0 failed, 6 skipped.
  - Browser tests: 10 passed.
  - Overall command exited successfully.

  ![npm test result](images/p2- 26.png)

- Release name, pack and verify output, `release.json` retained at:
  - Release name: `playable-02`.
  - The `playable-01` destination already existed, so I used a new release name instead of overwriting it.
  - Pack command: `python3 tools/release.py pack ../releases/playable-02`.
  - Pack result: `Packed release playable-02 (treasure): 47 files`.
  - Verify command: `python3 tools/release.py verify ../releases/playable-02`.
  - Verify result: `Release playable-02 verified: 47 files match release.json (SHA-256)`.
  - The release inventory `release.json` is retained in `projects/releases/playable-02/`.

  ![Release pack result](images/p2-27.png)

  <!-- ![Release verification result](images/p2-28.png) -->

- Running the packaged release:
  - Started using `python3 ../releases/playable-02/serve.py`.
  - The server listened at `http://127.0.0.1:4182/`.
  - The local event view was available at `/events.html`.
  - Kept the release server running while performing the browser checks.

  ![Packaged release server running](images/p2-29.png)

- Browser checks against the running release:
  - Command: `P2_URL=http://127.0.0.1:4182 npm run check:browser`.
  - Result: 10 tests passed.
  - All browser checks passed against the packaged release.

  ![Browser tests against the release](images/p2-30.png)

- Release response header:
  - Opened the browser Network tab and inspected the `GET /api/boards/reference` request.
  - Response status: `200 OK`.
  - `X-Lab-Environment: local`.
  - `X-Lab-Release: playable-02`.
  - This confirmed that the running packaged release answered the request.

  ![Release response header](images/p2-31.png)

- Source vs artifact vs process and scope:
  - Source: `projects/my-p2/src/` and `projects/my-p2/tests/`, containing the game implementation and tests.
  - Artifact: `projects/releases/playable-02/`, containing the packed release and its SHA-256 inventory in `release.json`.
  - Process: `python3 ../releases/playable-02/serve.py`, serving the packaged release locally at `127.0.0.1:4182`.
  - Ran the browser checks against this release and stopped the server with Ctrl+C afterwards.
  - Scope: local only. This was not a BP, cloud, container or Kubernetes deployment.


## 10. Individual responses

- Changed invalid or completion input:
  - Selected an invalid movement input that attempts to move the player into a wall.
  - Prediction: The action should be rejected with reason `WALL`.
  - Expected result: Position, score and moves remaining should remain unchanged.
  - Execution: Tested the wall collision behaviour in Section 7.
  - Actual result: After restoring the wall-check condition, the action was rejected and the state remained unchanged.

- Public-start trace and one bounded change I made myself:
  - Public-start trace:
    - Clicked Start in the browser.
    - `api.ts` loaded and validated the game data.
    - `app.ts` created the initial game state.
    - Player actions were passed to the game rules in `rules.ts`.
    - The returned state was displayed in the browser.
  - Bounded change:
    - Restored the wall collision check in `src/rules.ts`.
    - The check rejects movement into a configured wall with reason `WALL`.
    - Verified the correction using the same regression test: it failed before the correction and passed afterwards.



## 11. Assistance and status

- Supplied examples/hints/checkpoints reused:
  - Supplied fixtures.
  - Supplied `connect`, `paint`, `text`, `parseConfig` and telemetry helpers.
  - Project README and learner manual.
  - Used guided support to understand the tasks, debug issues, run tests and complete the evidence log.

- Status per outcome:
  1. Typed models: completed with guided support.
  2. Core logic: completed with guided support.
  3. Browser lifecycle: completed with guided support (automated checks pass; manual public-start trace still needs to be independently explained).
  4. API loading and failure: completed with guided support (automated checks pass and failure cases were manually checked).
  5. Debugging: completed with guided support (wall-check defect reproduced, corrected and regression test passed).
  6. Event: completed with guided support (accepted and rejected actions inspected in the local event view and compared with game state; collector failure also tested).
  7. Release: completed with guided support (release packed, SHA-256 verification passed, and all 10 browser checks passed against the release).

- Environment blocked:
  - None on the final run.
  - Earlier, the Playwright browser was missing. Installed Chromium and the `chromium-headless-shell` build using `npx playwright install chromium-headless-shell`.

<!-- - Next in-class revisit:
  - Independently explain the public-start flow from the browser to the API and game rules.
  - Practise predicting an invalid action's result before running it.
  - Explain the wall-check correction and how the regression test verified it. -->
