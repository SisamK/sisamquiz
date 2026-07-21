"use client";

import { useEffect, useState } from "react";

type Props = {
  seconds?: number;
  paused: boolean;
  onTimeUp: () => void;
};

export default function CountdownTimer({
  seconds = 10,
  paused,
  onTimeUp,
}: Props) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  // Restart timer whenever a new question starts
  useEffect(() => {
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (paused) return;

    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, paused, onTimeUp]);

  // Color changes
  let color = "#22c55e"; // Green

  if (timeLeft <= 6) color = "#f59e0b"; // Orange

  if (timeLeft <= 3) color = "#ef4444"; // Red

  const progress = (timeLeft / seconds) * 100;

  return (
    <div className="mb-8 flex justify-center">

      <div
        className={`
          flex
          h-28
          w-28
          items-center
          justify-center
          rounded-full
          border-8
          bg-white
          font-black
          shadow-2xl
          transition-all
          duration-300
          ${timeLeft <= 3 ? "animate-pulse" : ""}
        `}
        style={{
          borderColor: color,
          color,
          boxShadow: `0 0 25px ${color}`,
          background: `conic-gradient(
            ${color} ${progress * 3.6}deg,
            #e5e7eb 0deg
          )`,
        }}
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl">
          {timeLeft}
        </div>
      </div>

    </div>
  );
}