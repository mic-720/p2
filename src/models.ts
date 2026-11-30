// OWNED BY YOU. Precise state and action types, and the invariants they must keep.
//
// Treasure route (fixtures F01-F11). Field names match the fixtures' `state` objects.

/** A cell on the board: column x and row y, counted from (0,0) at the top-left. */
export interface Position {
  readonly x: number;
  readonly y: number;
}

/** The game state your rules return and the page paints. */
export interface GameState {
  // Where the player stands. Invariant: always on the board (0 <= x < 3, 0 <= y < 3)
  // and never on a wall cell.
  readonly position: Position;
  // Moves left. Invariant: a whole number that never goes below 0; it only drops
  // when a move is accepted.
  readonly movesRemaining: number;
  // Points gained. Invariant: 0, or 10 once the treasure has been collected; never added twice.
  readonly score: number;
  // Ids of treasures already taken (e.g. "t1"). Invariant: each id appears at most once.
  readonly collected: readonly string[];
  // Where the game stands. Invariant: "won" or "lost" are final; no action changes them.
  readonly status: "playing" | "won" | "lost";
}

/** The four compass directions a move may take. */
export type Direction = "north" | "east" | "south" | "west";

/** One permitted player action: a move in one of the four directions. */
export interface GameAction {
  readonly type: "move";
  // Invariant: must be one of the four directions; anything else is rejected at runtime
  // with INVALID_ACTION (the type cannot enforce this for data arriving from outside).
  readonly direction: Direction;
}

/** The result envelope every evaluate() call returns: { accepted, reason, state }. */
export interface RuleResult {
  readonly accepted: boolean;
  readonly reason: string | null;
  readonly state: GameState;
}
