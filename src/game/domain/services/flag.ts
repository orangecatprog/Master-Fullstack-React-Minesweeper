import type { GameState } from "../state/gameState";

export const flag = (state: GameState, x: number, y: number): GameState => {
    const cell = state.board[x]?.[y];
    if (!cell || cell.isRevealed) return state;
    const isNowFlagged = !cell.isFlagged;
    return {
        ...state,
        board: state.board.map((row, i) =>
            i === x
                ? row.map((c, j) =>
                      j === y ? { ...c, isFlagged: isNowFlagged } : c,
                  )
                : row,
        ),
        flags: state.flags + (isNowFlagged ? 1 : -1),
    };
};
