// Hooks
import { useEffect, useRef, useState } from "react";

// Icons
import { FaStopwatch } from "react-icons/fa";
import { VscDebugStart, VscDebugStop, VscDebugRestart } from "react-icons/vsc";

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
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");

    return { minutes, seconds, milliseconds };
  };

  const time = formatTime();

  return (
    <div className="bg-[#f0f2f5] min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="flex items-center gap-3 text-4xl md:text-6xl font-bold text-[#2e133a] font-mono mb-10 md:mb-16">
        Stopwatch <FaStopwatch className="text-blue-500" />
      </h1>

      <div className="bg-[#2e133a] rounded-4xl p-8 md:p-20 font-mono shadow-2xl w-full max-w-2xl">
        <div className="flex flex-col items-center mb-10 md:mb-15">
          <div className="text-6xl sm:text-7xl md:text-[110px] text-white font-bold tracking-tighter flex items-baseline justify-center">
            <span className="tracking-wider">{time.minutes}</span>
            <span className="text-blue-400 opacity-50 px-1">:</span>
            <span className="tracking-wider">{time.seconds}</span>
            <span className="text-blue-400 opacity-50 px-1">:</span>
            <span className="text-blue-400 tracking-wider">
              {time.milliseconds}
            </span>
          </div>

          <div className="grid grid-cols-3 w-full text-center mt-4 text-[10px] md:text-sm uppercase tracking-widest text-slate-400 font-bold">
            <p>Min</p>
            <p>Sec</p>
            <p>Ms</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 md:gap-12">
          <button
            onClick={reset}
            title="Reset"
            className="group py-3 sm:py-4 w-full flex items-center justify-center text-white rounded-2xl bg-blue-500/10 border border-blue-500/50 hover:bg-blue-500 transition-all active:scale-95"
          >
            <VscDebugRestart className="text-2xl group-hover:-rotate-45 transition-transform" />
          </button>

          <button
            onClick={stop}
            title="Stop"
            className="py-3 sm:py-4 w-full flex items-center justify-center text-white rounded-2xl bg-red-500 hover:bg-red-600 transition-all shadow-lg shadow-red-500/20 active:scale-95"
          >
            <VscDebugStop className="text-2xl" />
          </button>

          <button
            onClick={start}
            title="Start"
            className="py-3 sm:py-4 text-white w-full flex items-center justify-center rounded-2xl bg-green-600 hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 active:scale-95"
          >
            <VscDebugStart className="text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
};
