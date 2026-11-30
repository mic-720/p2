// OWNED BY YOU. Your changed-input regression with an INDEPENDENT expected value.
//
// Changed input (not in F01-F11): the player is already standing on the treasure's cell (2,0)
// after collecting t1, then steps off to (1,0) and back onto (2,0). Hand-worked expectation,
// written BEFORE running:
//   before: position (1,0), movesRemaining 5, score 10, collected ["t1"], status playing
//   action: move east -> position (2,0)
//   after:  accepted, reason null, position (2,0), movesRemaining 4, score 10 (t1 is not re-scored),
//           collected ["t1"], status playing (2,0) is not the exit (2,2)
//
// Run with: npm run check:rules   (it builds first, then imports the compiled rules from dist/)

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseConfig } from "../dist/supplied/config.js";
import { evaluate } from "../dist/rules.js";

const config = parseConfig("treasure", JSON.parse(readFileSync(new URL("../fixtures/board-reference.json", import.meta.url), "utf8")));

test("learner regression: stepping back onto a collected treasure does not score again", () => {
  const state = Object.freeze({
    position: Object.freeze({ x: 1, y: 0 }),
    movesRemaining: 5,
    score: 10,
    collected: Object.freeze(["t1"]),
    status: "playing",
  });
  const action = Object.freeze({ type: "move", direction: "east" });

  
  const before = JSON.stringify(state);

  const result = evaluate(config, state, action);

  assert.deepStrictEqual(result, {
    accepted: true,
    reason: null,
    state: {
      position: { x: 2, y: 0 },
      movesRemaining: 4,
      score: 10,
      collected: ["t1"],
      status: "playing",
    },
  });
  assert.equal(JSON.stringify(state), before, "evaluate() must not mutate its input state");
});
