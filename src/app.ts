// OWNED BY YOU. The application adapter: load -> start -> dispatch -> restart.
//
// Supplied boundary you call:
//   connect(GENRE, { dispatch, start, restart, reload })   once, at startup (src/supplied/controls.ts)
//   playable(enabled)                                      enable/disable the action buttons
//   paint(state)                                           show the state you choose (src/supplied/render.ts)
//   text(region, message)                                  "api" | "status" | "result" | "telemetry"
//   identify(runId)                                        show the run ID and point the event link at it
//   newRunId(), recordEvent(event)                         event helper (src/supplied/telemetry.ts)

import { GENRE } from "./genre.js";
import { loadConfig } from "./api.js";
import { evaluate, initialState, isFinished } from "./rules.js";
import type { GameState } from "./models.js";
import type { TreasureConfig } from "./supplied/config.js";
import { connect, playable } from "./supplied/controls.js";
import { identify, paint, text } from "./supplied/render.js";
import { newRunId, recordEvent } from "./supplied/telemetry.js";

// The last game-data definition that passed verification. A failed reload leaves it in place.
let config: TreasureConfig | null = null;
// The current game, or null before Start.
let state: GameState | null = null;
let runId = "";
let sequence = 0;

function show(current: GameState): void {
  paint(current);
  playable(!isFinished(current));
  if (current.status === "won") text("status", "You won: you reached the exit holding the treasure.");
  else if (current.status === "lost") text("status", "Game over: no moves left. Press Restart to play again.");
  else text("status", "Playing: reach the exit holding the treasure.");
}

async function load(): Promise<void> {
  text("api", "Loading game data...");
  try {
    config = await loadConfig();
    text("api", `Game data verified: ${config.name}`);
    // Only announce readiness when no game is in progress; a running game keeps its status line.
    if (!state) text("status", "Game data verified. Press Start to play.");
  } catch (error) {
    // Transport and data problems go to the api region only; game status is untouched.
    text("api", error instanceof Error ? error.message : "Game data request failed.");
  }
}

function start(): void {
  if (!config) {
    text("status", "Game data is not verified yet. Press Reload game data.");
    return;
  }
  runId = newRunId();
  sequence = 0;
  identify(runId);
  state = initialState(config);
  text("result", "");
  text("telemetry", "No action recorded yet.");
  show(state);
}

function dispatch(action: { readonly type: "move"; readonly direction: "north" | "east" | "south" | "west" }): void {
  if (!config || !state) {
    text("result", "Press Start first.");
    return;
  }
  const before = state;
  const result = evaluate(config, before, action);
  state = result.state;
  sequence += 1;

  show(state);
  text("result", result.accepted ? `Accepted: ${action.direction}` : `Rejected: ${result.reason}`);

  // Recording failure must never undo the action: it is only reported in the telemetry region.
  recordEvent({
    runId,
    sequence,
    action: action.direction,
    accepted: result.accepted,
    before,
    after: result.state,
  })
    .then(() => text("telemetry", "Recorded locally"))
    .catch(() => text("telemetry", "Local recording unavailable"));
}

connect(GENRE, {
  dispatch,
  start,
  restart: start,
  reload: () => {
    void load();
  },
});

playable(false);
text("status", "Loading game data before you can start.");
void load();
