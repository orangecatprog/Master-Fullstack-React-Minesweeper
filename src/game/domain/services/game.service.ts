import { Observable, type EventListener } from "../../../shared/services/Observable";
import { PlayerStatus } from "../state/PlayerStatus";


export class GameService {
    private static instance: GameService;
    gameStatus: Observable<PlayerStatus>

    private constructor() {
        this.gameStatus = new Observable<PlayerStatus>();
    }

    public static getInstance(): GameService {
        if (!GameService.instance) {
            GameService.instance = new GameService();
        }
        return GameService.instance;
    }

    public startGame() {
        this.gameStatus.notify(PlayerStatus.Playing);
    }

    public resetGame() {
        this.gameStatus.notify(PlayerStatus.Idle);
    }

    public winGame() {
        this.gameStatus.notify(PlayerStatus.Won);
    }

    public loseGame() {
        this.gameStatus.notify(PlayerStatus.Lost);
    }

    public getGameStatus(): Observable<PlayerStatus> {
        return this.gameStatus;
    }

    public subscribeGameStatus(fn: EventListener<PlayerStatus>) {
        this.gameStatus.subscribe(fn);
    }
}
