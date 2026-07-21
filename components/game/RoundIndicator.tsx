"use client";

import { useGameStore } from "@/store/gameStore";

export default function RoundIndicator() {
  const { round, phase } = useGameStore();

  return (
    <div className="mb-8 flex items-center justify-between rounded-2xl bg-white p-5 shadow-lg">

      <div>
        <p className="text-sm text-gray-500">
          CURRENT ROUND
        </p>

        <h2 className="text-3xl font-black text-indigo-700">
          Round {round}
        </h2>
      </div>

      <div className="rounded-full bg-indigo-100 px-6 py-3 text-lg font-bold text-indigo-700">
        {phase === "clockwise"
          ? "🔄 Clockwise"
          : "🔁 Anti-clockwise"}
      </div>

    </div>
  );
}