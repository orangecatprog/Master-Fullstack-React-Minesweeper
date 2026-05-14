import { flag } from "../services/flag";
import { reset } from "../services/reset";
import { reveal } from "../services/reveal";
import { status } from "../services/status";
import { GameActionType, type GameAction } from "./actions";
import type { GameState } from "./gameState";

export function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case GameActionType.REVEAL: {
            return reveal(state, action.payload.row, action.payload.col);
        }

        case GameActionType.FLAG: {
            return flag(state, action.payload.row, action.payload.col);
        }

        case GameActionType.RESET: {
            return reset(
                state,
                action.payload.width,
                action.payload.height,
                action.payload.mines,
            );
        }

        case GameActionType.STATUS: {
            return status(state, action.payload);
        }

        default:
            return state;
    }
}
