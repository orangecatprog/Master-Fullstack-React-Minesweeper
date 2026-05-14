import type { PlayerStatus } from "./PlayerStatus";

export enum GameActionType {
    REVEAL,
    FLAG,
    RESET,
    STATUS,
}

export type GameAction =
    | { type: GameActionType.REVEAL; payload: { row: number; col: number } }
    | { type: GameActionType.FLAG; payload: { row: number; col: number } }
    | {
          type: GameActionType.RESET;
          payload: { width: number; height: number; mines: number };
      }
    | { type: GameActionType.STATUS; payload: PlayerStatus };
