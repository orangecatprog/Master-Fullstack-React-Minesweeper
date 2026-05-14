import { createContext } from "react";
import { initialState, type GameState } from "../domain/state/gameState";
import type { GameAction } from "../domain/state/actions";

interface GameContextType {
    state: GameState;
    dispatch: React.Dispatch<GameAction>;
}

const initialContextType: GameContextType = {
    state: initialState,
    dispatch: () => null,
};

export const GameContext = createContext<GameContextType>(initialContextType);
