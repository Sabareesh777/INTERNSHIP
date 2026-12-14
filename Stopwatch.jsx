import { useState, useEffect } from "react";

function Stopwatch() {

  const [seconds, setSeconds] = useState(0);

  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {

    if (isRunning) {

      const timer = setInterval(() => {

        setSeconds((prev) => prev + 1);

      }, 1000);

      return () => clearInterval(timer);
    }

  }, [isRunning]);


  function handleReset() {
    setIsRunning(false);
    setSeconds(0);
  }


  function formatTime() {

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }


  return (
    <div className="stopwatch">

      <h2>Stopwatch</h2>

      <h1>{formatTime()}</h1>

      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>

      <button onClick={handleReset}>
        Reset
      </button>

    </div>
  );
}

export default Stopwatch;