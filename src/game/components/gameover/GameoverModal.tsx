import { useEffect, useState } from "react";
import { useGameContext } from "../../context/hook";
import { GameService } from "../../domain/services/game.service";
import { PlayerStatus } from "../../domain/state/PlayerStatus";
import { GameActionType } from "../../domain/state/actions";

interface GameoverModalProps {
    onOpenNewGame: () => void;
}

export const GameoverModal = ({ onOpenNewGame }: GameoverModalProps) => {
    const { state, dispatch } = useGameContext();
    const [modalStatus, setModalStatus] = useState<PlayerStatus | null>(null);

    useEffect(() => {
        const service = GameService.getInstance();
        const listener = (status: PlayerStatus) => {
            if (status === PlayerStatus.Won || status === PlayerStatus.Lost) {
                setModalStatus(status);
            } else if (status === PlayerStatus.Idle) {
                setModalStatus(null);
            }
        };
        service.subscribeGameStatus(listener);
        return () => {
            service.getGameStatus().unsubscribe(listener);
        };
    }, []);

    if (modalStatus === null) return null;

    const handleReset = () => {
        const { width, height, mines } = state.boardConfig;
        dispatch({ type: GameActionType.RESET, payload: { width, height, mines } });
        GameService.getInstance().resetGame();
    };

    const handleNewSettings = () => {
        dispatch({ type: GameActionType.STATUS, payload: PlayerStatus.Idle });
        onOpenNewGame();
    };

    return (
        <div className="overlay">
            <div className="modal">
                <div className="modal-result">
                    {modalStatus === PlayerStatus.Won ? "You Win!" : "Game Over"}
                </div>
                <div className="modal-actions" style={{ flexDirection: "column" }}>
                    <button className="btn" onClick={handleReset}>
                        New Game with same settings
                    </button>
                    <button className="btn" onClick={handleNewSettings}>
                        New Game with different settings
                    </button>
                </div>
            </div>
        </div>
    );
};
