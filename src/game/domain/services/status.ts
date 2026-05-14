import type { GameState } from "../state/gameState";
import type { PlayerStatus } from "../state/PlayerStatus";

export const status = (state: GameState, status: PlayerStatus): GameState => {
    return { ...state, status };
};
