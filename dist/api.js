// OWNED BY YOU. Request the game data, separate HTTP and JSON failures, and call parseConfig.
//
// Route: GET /api/boards/reference (treasure) or GET /api/ranges/reference (range), same origin.
// Report each failure kind with its own message: network/HTTP failure, malformed JSON, and an
// unexpected definition (parseConfig throws ConfigError). Transport problems are not game status.
import { GENRE } from "./genre.js";
import { parseConfig } from "./supplied/config.js";
const ROUTES = {
    treasure: "/api/boards/reference",
    range: "/api/ranges/reference",
};
export async function loadConfig() {
    let response;
    try {
        response = await fetch(ROUTES[GENRE]);
    }
    catch {
        throw new Error("Game data request failed: network error (is the server running?)");
    }
    if (!response.ok)
        throw new Error(`Game data request failed: HTTP ${response.status}`);
    let data;
    try {
        data = await response.json();
    }
    catch {
        throw new Error("Game data response was malformed JSON");
    }
    // parseConfig throws ConfigError ("Unexpected game definition ...") for a wrong definition.
    return parseConfig(GENRE, data);
}
//# sourceMappingURL=api.js.map