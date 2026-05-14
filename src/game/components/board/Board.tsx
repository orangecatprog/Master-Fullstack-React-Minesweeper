import { useGameContext } from "../../context/hook";
import { Cell } from "./Cell";

export const Board = () => {
    const { state } = useGameContext();

    return (
        <div className="board">
            {state.board.map((row, i) => (
                <div className="board-row" key={i}>
                    {row.map((_cell, j) => (
                        <Cell row={i} col={j} key={j} />
                    ))}
                </div>
            ))}
        </div>
    );
};
