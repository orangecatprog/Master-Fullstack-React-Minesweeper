import type { Board } from "../models/Board";
import type { GameState } from "../state/gameState";
import { PlayerStatus } from "../state/PlayerStatus";

const createVoidBoard = (width: number, height: number): Board => {
    const board: Board = [];
    for (let i = 0; i < width; i++) {
        board[i] = [];
        for (let j = 0; j < height; j++) {
            board[i][j] = {
                isMine: false,
                isRevealed: false,
                isFlagged: false,
                adjacentMines: 0,
            };
        }
    }

    return board;
};

const createMinesBoard = (boardx: Board, mines: number): Board => {
    const board = boardx.map((row) => row.map((cell) => cell));

    let placed = 0;
    while (placed < mines) {
        const x = Math.floor(Math.random() * board.length);
        const y = Math.floor(Math.random() * board[x].length);
        if (!board[x][y].isMine) {
            board[x][y].isMine = true;
            placed++;
        }
    }
    return board;
};

const countAdjacentMines = (boardx: Board): Board => {
    const board = boardx.map((row) => row.map((cell) => cell));

    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            if (board[i][j].isMine) continue;
            let count = 0;
            for (
                let k = Math.max(0, i - 1);
                k <= Math.min(i + 1, board.length - 1);
                k++
            ) {
                for (
                    let l = Math.max(0, j - 1);
                    l <= Math.min(j + 1, board[i].length - 1);
                    l++
                ) {
                    if (board[k][l].isMine) count++;
                }
            }
            board[i][j].adjacentMines = count;
        }
    }
    return board;
};

export const reset = (
    state: GameState,
    width: number,
    height: number,
    mines: number,
): GameState => {
    let board = createVoidBoard(width, height);
    board = createMinesBoard(board, mines);
    board = countAdjacentMines(board);
    return {
        ...state,
        board,
        boardConfig: { width, height, mines },
        flags: 0,
        status: PlayerStatus.Idle,
    };
};
