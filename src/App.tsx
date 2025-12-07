import "./App.css";
import { useEffect, useState } from "react";

function App() {
    const initialTime = 60;
    const [timeLeft, setTimeLeft] = useState(initialTime);
    const [isRunning, setIsRunning] = useState(false);

    const r = 118;
    const circumference = 2 * Math.PI * r;

    const progress = timeLeft / initialTime;
    const strokeDashoffset = circumference * (1 - progress);

    function startStopTimer() {
        if (timeLeft === 0) {
            setTimeLeft(initialTime);
        }
        setIsRunning((prev) => !prev);
    }

    function button() {
        if (isRunning) {
            return (
                <button className={"stop"} onClick={startStopTimer}></button>
            );
        } else {
            return (
                <button className={"start"} onClick={startStopTimer}></button>
            );
        }
    }

    function resetTimer() {
        setIsRunning(false);
        setTimeLeft(initialTime);
    }

    useEffect(() => {
        if (!isRunning) return;

        const internalId = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setIsRunning(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(internalId);
    }, [isRunning]);

    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");
    const formattedTime = `${minutes}:${seconds}`;

    return (
        <>
            <div className={"container"}>
                <div className={"timer"}>
                    <div className={"timer-main-text"}>Timer</div>

                    <div className={"timer-progress-bar-no-fill"}>
                        <svg
                            className="timer-circle"
                            width="236"
                            height="236"
                        >
                            <circle
                                className="timer-circle-bg"
                                cx="118"
                                cy="118"
                                r={r}
                            />
                            <circle
                                className="timer-circle-progress"
                                cx="118"
                                cy="118"
                                r={r}
                                style={{
                                    strokeDasharray: circumference,
                                    strokeDashoffset: strokeDashoffset,
                                }}
                            />
                        </svg>

                        <div className={"timer-progress-bar"}>
                            <div className={"timer-counter"}>{formattedTime}</div>
                        </div>
                    </div>

                    <div className={"timer-buttons"}>
                        <button
                            onClick={resetTimer}
                            className={"timer-reset"}
                        ></button>
                        <div>{button()}</div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
