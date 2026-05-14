import { type Board } from "../models/Board";
import { reset } from "../services/reset";
import { PlayerStatus } from "./PlayerStatus";

export interface GameState {
    board: Board;
    status: PlayerStatus;
    boardConfig: {
        width: number;
        height: number;
        mines: number;
    };
    flags: number;
}

export const initialStateWithoutBoard: GameState = {
    board: [],
    status: PlayerStatus.Idle,
    boardConfig: {
        width: 0,
        height: 0,
        mines: 0,
    },
    flags: 0,
};

export const initialState = reset(
    initialStateWithoutBoard,
    10,
    10,
    15
);
