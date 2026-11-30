// OWNED BY YOU. Pure rules: no DOM, clock, randomness or I/O, and never mutate an input.
//
//   initialState(config)                 -> a fresh state for the validated configuration
//   evaluate(config, state, action)      -> { accepted, reason, state }   (see GAME-CONTRACT.md)
//
// Treasure route (fixtures F01-F11).
/** Column and row change for each direction (y grows downwards). */
const STEP = {
    north: { dx: 0, dy: -1 },
    east: { dx: 1, dy: 0 },
    south: { dx: 0, dy: 1 },
    west: { dx: -1, dy: 0 },
};
function isDirection(value) {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(STEP, value);
}
export function initialState(config) {
    return {
        position: { x: config.start.x, y: config.start.y },
        movesRemaining: config.initialMoves,
        // movesRemaining: "six",
        score: 0,
        collected: [],
        status: "playing",
    };
}
/** True when no further action can be accepted (used by your app to disable the action buttons). */
export function isFinished(state) {
    return state.status !== "playing";
}
function rejected(reason, state) {
    return { accepted: false, reason, state };
}
export function evaluate(config, state, action) {
    if (isFinished(state))
        return rejected("GAME_COMPLETE", state);
    const direction = action.direction;
    if (action.type !== "move" || !isDirection(direction))
        return rejected("INVALID_ACTION", state);
    const { dx, dy } = STEP[direction];
    const x = state.position.x + dx;
    const y = state.position.y + dy;
    if (x < 0 || y < 0 || x >= config.width || y >= config.height)
        return rejected("EDGE", state);
    if (config.walls.some((wall) => wall.x === x && wall.y === y))
        return rejected("WALL", state);
    // Accepted move: one move is spent. A treasure scores once, the first time it is reached.
    let score = state.score;
    const collected = [...state.collected];
    const treasure = config.treasures.find((t) => t.x === x && t.y === y && !collected.includes(t.id));
    if (treasure) {
        score += treasure.value;
        collected.push(treasure.id);
    }
    const movesRemaining = state.movesRemaining - 1;
    const atExit = x === config.exit.x && y === config.exit.y;
    // Winning is checked before the zero-move loss (F07).
    let status = "playing";
    if (atExit && collected.length > 0)
        status = "won";
    else if (movesRemaining === 0)
        status = "lost";
    return {
        accepted: true,
        reason: null,
        state: {
            position: { x, y },
            movesRemaining,
            score,
            collected,
            status,
        },
    };
}
//# sourceMappingURL=rules.js.map