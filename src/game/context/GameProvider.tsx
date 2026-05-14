import { useReducer, type PropsWithChildren } from "react";
import { GameContext } from "./GameContext";
import { gameReducer } from "../domain/state/gameReducer";
import { initialState } from "../domain/state/gameState";

export const GameProvider = ({ children }: PropsWithChildren) => {
    const [state, dispatch] = useReducer(gameReducer, initialState);

    return (
        <GameContext.Provider value={{ state, dispatch }}>
            {children}
        </GameContext.Provider>
    );
};
