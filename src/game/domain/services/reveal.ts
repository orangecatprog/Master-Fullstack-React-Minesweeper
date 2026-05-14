import type { Board } from "../models/Board";
import type { GameState } from "../state/gameState";
import { PlayerStatus } from "../state/PlayerStatus";
import { GameService } from "./game.service";

const floodFill = (board: Board, startX: number, startY: number): Board => {
    const height = board.length;
    if (height === 0) return board;
    const width = board[0].length;

    const queue: [number, number][] = [[startX, startY]];
    const visited = new Set<number>();

    while (queue.length > 0) {
        const [cx, cy] = queue.shift()!;
        const key = cx * width + cy;
        if (visited.has(key)) continue;
        visited.add(key);

        if (board[cx][cy].isRevealed || board[cx][cy].isFlagged) continue;

        board[cx][cy] = { ...board[cx][cy], isRevealed: true };

        if (board[cx][cy].adjacentMines === 0) {
            for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {
                    if (dx === 0 && dy === 0) continue;
                    const nx = cx + dx;
                    const ny = cy + dy;
                    if (nx >= 0 && nx < height && ny >= 0 && ny < width) {
                        queue.push([nx, ny]);
                    }
                }
            }
        }
    }

    return board;
};

const checkWin = (board: Board): boolean => {
    for (const row of board) {
        for (const cell of row) {
            if (!cell.isMine && !cell.isRevealed) return false;
        }
    }
    return true;
};

export const reveal = (state: GameState, x: number, y: number): GameState => {
    const cell = state.board[x]?.[y];
    if (!cell || cell.isFlagged || cell.isRevealed) return state;

    if (cell.isMine) {
        const newBoard = state.board.map(row =>
            row.map(c => (c.isMine ? { ...c, isRevealed: true } : c)),
        );
        GameService.getInstance().loseGame();
        return {
            ...state,
            board: newBoard,
            status: PlayerStatus.Lost,
        };
    }

    const newBoard = floodFill(
        state.board.map(row => [...row]),
        x,
        y,
    );
    if (checkWin(newBoard)) {
        GameService.getInstance().winGame();
        let autoFlags = 0;
        const flaggedBoard = newBoard.map(row =>
            row.map(c => {
                if (c.isMine && !c.isFlagged) {
                    autoFlags++;
                    return { ...c, isFlagged: true };
                }
                return c;
            }),
        );
        return {
            ...state,
            board: flaggedBoard,
            status: PlayerStatus.Won,
            flags: state.flags + autoFlags,
        };
    }

    return {
        ...state,
        board: newBoard,
        status: state.status === PlayerStatus.Idle ? PlayerStatus.Playing : state.status,
    };
};
