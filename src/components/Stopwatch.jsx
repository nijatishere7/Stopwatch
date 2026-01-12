import { useEffect, useRef, useState } from "react";
import { VscDebugStart, VscDebugStop, VscDebugRestart } from "react-icons/vsc";
import { FaStopwatch } from "react-icons/fa";

export const Stopwatch = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalIdRef = useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      intervalIdRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10);
    }

    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [isRunning]);

  const start = () => {
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedTime;
  };

  const stop = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setElapsedTime(0);
    setIsRunning(false);
  };

  const formatTime = () => {
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");

    return `${minutes}:${seconds}:${milliseconds}`;
  };

  return (
    <div className="bg-[#eee] min-h-screen flex items-center justify-center">
      <h1
        className="absolute top-30 flex items-center gap-2 text-6xl
       font-semibold text-[#2e133a] font-mono"
      >
        Stopwatch <FaStopwatch />
      </h1>
      <div className="bg-[#2e133a] rounded-3xl p-20 font-mono">
        <div className="text-9xl text-white font-semibold tracking-[3px] mb-15">
          {formatTime()}
          <div className="flex items-center">
            <p className="text-xl mt-5 ml-7">Minutes</p>
            <p className="text-xl mt-5 ml-30">Seconds</p>
            <p className="text-xl mt-5 ml-20">Milliseconds</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-12">
          <button
            onClick={reset}
            className="py-3 w-full flex items-center justify-center text-white
            rounded-lg bg-blue-500 hover:bg-blue-400 transition-all"
          >
            <VscDebugRestart className="text-2xl" />
          </button>
          <button
            onClick={stop}
            className="py-3 w-full flex items-center justify-center text-white
            rounded-lg bg-red-500 hover:bg-red-400 transition-all"
          >
            <VscDebugStop className="text-2xl" />
          </button>
          <button
            onClick={start}
            className="py-3 text-white w-full flex items-center justify-center 
            rounded-lg bg-green-600 hover:bg-green-500 transition-all"
          >
            <VscDebugStart className="text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
};
