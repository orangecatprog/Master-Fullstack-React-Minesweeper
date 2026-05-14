import { useState } from "react";
import { useGameContext } from "../../context/hook";
import { GameService } from "../../domain/services/game.service";
import { GameActionType } from "../../domain/state/actions";
import { DIFFICULTIES, currentBoardPreset, isCustomDifficulty, type DifficultyKey } from "../../domain/config/difficulties";

interface NewGameModalProps {
    onClose: () => void;
}

export const NewGameModal = ({ onClose }: NewGameModalProps) => {
    const { state, dispatch } = useGameContext();
    const [difficulty, setDifficulty] = useState<DifficultyKey>(() => currentBoardPreset(state.boardConfig));
    const [width, setWidth] = useState(state.boardConfig.width || 10);
    const [height, setHeight] = useState(state.boardConfig.height || 10);
    const [mines, setMines] = useState(state.boardConfig.mines || 10);

    const handleDifficultyChange = (key: DifficultyKey) => {
        setDifficulty(key);
        const preset = DIFFICULTIES[key];
        if (preset.width != null) {
            setWidth(preset.width);
            setHeight(preset.height!);
            setMines(preset.mines!);
        }
    };

    const handleStart = () => {
        dispatch({ type: GameActionType.RESET, payload: { width, height, mines } });
        GameService.getInstance().resetGame();
        onClose();
    };

    const maxMines = width * height - 1;
    const isCustom = isCustomDifficulty(difficulty);

    return (
        <div className="overlay">
            <div className="modal">
                <h2 className="modal-title">New Game</h2>

                <div className="form-group" style={{ marginBottom: 24 }}>
                    <label className="form-label">Difficulty</label>
                    <select
                        className="form-select"
                        value={difficulty}
                        onChange={(e) => handleDifficultyChange(e.target.value as DifficultyKey)}
                    >
                        {Object.entries(DIFFICULTIES).map(([key, preset]) => (
                            <option key={key} value={key}>{preset.label}</option>
                        ))}
                    </select>
                </div>

                {isCustom && (
                    <>
                        <div className="form-group">
                            <label className="form-label">Width: {width}</label>
                            <input
                                className="form-range"
                                type="range"
                                min={5} max={30}
                                value={width}
                                onChange={(e) => setWidth(Number(e.target.value))}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Height: {height}</label>
                            <input
                                className="form-range"
                                type="range"
                                min={5} max={30}
                                value={height}
                                onChange={(e) => setHeight(Number(e.target.value))}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Mines: {mines}</label>
                            <input
                                className="form-range"
                                type="range"
                                min={1} max={maxMines}
                                value={mines}
                                onChange={(e) => setMines(Number(e.target.value))}
                            />
                        </div>
                    </>
                )}

                {!isCustom && (
                    <div className="modal-info">
                        {width} × {height} — {mines} mines
                    </div>
                )}

                <div className="modal-actions">
                    <button className="btn" onClick={onClose}>Cancel</button>
                    <button className="btn btn-primary" onClick={handleStart}>Start</button>
                </div>
            </div>
        </div>
    );
};
