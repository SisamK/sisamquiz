"use client";

import Link from "next/link";
import { useGameStore } from "@/store/gameStore";

export default function FinalLeaderBoard() {
  const { teams, resetGame } = useGameStore();

  const rankedTeams = [...teams].sort((a, b) => b.score - a.score);

  const medals = ["🥇", "🥈", "🥉", "🏅"];

  const titles = [
    "Champion",
    "Runner-up",
    "Third Place",
    "Fourth Place",
  ];

  const winner = rankedTeams[0];

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-100 via-white to-sky-100 p-10">

      {/* Congratulations */}
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 text-center shadow-2xl">

        <div className="text-8xl">🏆</div>

        <h1 className="mt-4 text-5xl font-black text-yellow-600">
          Congratulations!
        </h1>

        {winner && (
          <>
            <h2
              className="mt-6 text-4xl font-black"
              style={{ color: winner.color }}
            >
              {winner.name}
            </h2>

            <p className="mt-2 text-2xl font-semibold text-gray-700">
              Quiz Champion 🎉
            </p>

            <p className="mt-4 text-5xl">
              {winner.color === "red" && "❤️"}
              {winner.color === "green" && "🍀"}
              {winner.color === "blue" && "🐋"}
              {winner.color === "yellow" && "🌻"}
            </p>
          </>
        )}
      </div>

      {/* Rankings */}
      <div className="mx-auto mt-10 max-w-4xl space-y-6">

        {rankedTeams.map((team, index) => (

          <div
            key={team.id}
            className="rounded-3xl bg-white p-6 shadow-xl"
            style={{
              borderLeft: `15px solid ${team.color}`,
            }}
          >

            <div className="flex items-center justify-between">

              <div>

                <h2
                  className="text-3xl font-black"
                  style={{ color: team.color }}
                >
                  {medals[index]} {team.name}
                </h2>

                <p className="mt-2 text-lg text-gray-600">
                  {titles[index]}
                </p>

              </div>

              <div className="text-right">

                <p className="text-4xl font-black">
                  {team.score}
                </p>

                <p className="text-gray-500">
                  points
                </p>

              </div>

            </div>

            {/* Score Bar */}

            <div className="mt-5 h-5 overflow-hidden rounded-full bg-gray-200">

              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${Math.min(team.score, 100)}%`,
                  backgroundColor: team.color,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      {/* Buttons */}

      <div className="mt-12 flex justify-center gap-6">

        <Link href="/">
          <button
            onClick={resetGame}
            className="rounded-full bg-indigo-600 px-8 py-4 text-xl font-bold text-white shadow-xl hover:scale-105 transition"
          >
            🏠 Home
          </button>
        </Link>

        <Link href="/teams">
          <button
            onClick={resetGame}
            className="rounded-full bg-green-600 px-8 py-4 text-xl font-bold text-white shadow-xl hover:scale-105 transition"
          >
            🔄 Play Again
          </button>
        </Link>

      </div>

    </main>
  );
}