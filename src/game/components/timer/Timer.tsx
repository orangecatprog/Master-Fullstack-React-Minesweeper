import { useEffect, useRef, useState } from "react";
import { useGameContext } from "../../context/hook";
import { PlayerStatus } from "../../domain/state/PlayerStatus";

export const Timer = () => {
    const { state } = useGameContext();
    const [elapsed, setElapsed] = useState(0);
    const startTimeRef = useRef<number | null>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (state.status === PlayerStatus.Idle) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            intervalRef.current = null;
            startTimeRef.current = null;
            setElapsed(0);
        } else if (state.status === PlayerStatus.Playing) {
            if (startTimeRef.current === null) {
                startTimeRef.current = Date.now();
            }
            if (intervalRef.current === null) {
                intervalRef.current = setInterval(() => {
                    setElapsed(Math.floor((Date.now() - startTimeRef.current!) / 1000));
                }, 1000);
            }
        } else if (state.status === PlayerStatus.Won || state.status === PlayerStatus.Lost) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [state.status]);

    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    const display = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    return <div className="timer">{display}</div>;
};
