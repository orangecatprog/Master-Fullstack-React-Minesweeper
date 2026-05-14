import { useState } from "react";
import { Board } from "./components/board/Board";
import { GameoverModal } from "./components/gameover/GameoverModal";
import { NewGameModal } from "./components/newgame/NewGameModal";
import { Timer } from "./components/timer/Timer";
import { GameProvider } from "./context/GameProvider";

export const GameContainer = () => {
    const [showNewGame, setShowNewGame] = useState(false);

    return (
        <GameProvider>
            <div className="game-header">
                <Timer />
                <button className="btn" onClick={() => setShowNewGame(true)}>
                    New Game
                </button>
            </div>
            <Board />
            <GameoverModal onOpenNewGame={() => setShowNewGame(true)} />
            {showNewGame && <NewGameModal onClose={() => setShowNewGame(false)} />}
        </GameProvider>
    );
};
