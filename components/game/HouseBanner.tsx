"use client";

import { useGameStore } from "@/store/gameStore";

export default function HouseBanner() {
  const { houseOrder, currentHouseIndex, phase } = useGameStore();

  const house = houseOrder[currentHouseIndex];

  if (!house) return null;

  return (
    <div
      className="mx-auto mb-8 max-w-2xl rounded-3xl p-6 text-center text-white shadow-2xl"
      style={{
        backgroundColor: house.color,
        boxShadow: `0 0 25px ${house.color}`,
      }}
    >
      <h1 className="text-4xl font-black">
        🏠 {house.name}
      </h1>

      <p className="mt-2 text-xl font-semibold">
        {phase === "clockwise"
          ? "🔄 Clockwise Turn"
          : "🔁 Anti-clockwise Turn"}
      </p>
    </div>
  );
}