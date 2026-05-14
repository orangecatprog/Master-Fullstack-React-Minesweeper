import { useCallback } from "react";
import type { MouseEvent } from "react";
import { useGameContext } from "../../context/hook";
import { GameActionType } from "../../domain/state/actions";

interface CellProps {
    row: number;
    col: number;
}

const NUMBER_COLORS: Record<number, string> = {
    1: "#0000ff",
    2: "#008000",
    3: "#ff0000",
    4: "#000080",
    5: "#800000",
    6: "#008080",
    7: "#000000",
    8: "#808080",
};

export const Cell = ({ row, col }: CellProps) => {
    const { state, dispatch } = useGameContext();
    const cell = state.board[row]?.[col];

    const handleClick = useCallback(() => {
        if (!cell || cell.isRevealed || cell.isFlagged) return;
        dispatch({ type: GameActionType.REVEAL, payload: { row, col } });
    }, [cell, dispatch, row, col]);

    const handleContextMenu = useCallback(
        (e: MouseEvent) => {
            e.preventDefault();
            if (!cell || cell.isRevealed) return;
            dispatch({ type: GameActionType.FLAG, payload: { row, col } });
        },
        [cell, dispatch, row, col],
    );

    if (!cell) return null;

    let content: string | number = "";
    let isRevealed = false;

    if (cell.isFlagged && !cell.isRevealed) {
        content = "🚩";
    } else if (cell.isRevealed) {
        isRevealed = true;
        if (cell.isMine) {
            content = "💣";
        } else if (cell.adjacentMines > 0) {
            content = cell.adjacentMines;
        }
    }

    return (
        <div
            className={`cell${isRevealed ? " cell-revealed" : ""}`}
            onClick={handleClick}
            onContextMenu={handleContextMenu}
            style={{
                fontWeight: typeof content === "number" ? "bold" : "normal",
                color: typeof content === "number" ? NUMBER_COLORS[content] : "#000",
            }}
        >
            {content}
        </div>
    );
};
