"use client";

import { motion } from "framer-motion";
import { Team } from "@/types/team";

type Props = {
  team: Team;
};

export default function TeamCard({ team }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="rounded-3xl bg-white p-6 shadow-xl border-t-[12px]"
      style={{
        borderColor: team.color,
      }}
    >
      <div className="text-center">
        <div
          className="mx-auto h-16 w-16 rounded-full"
          style={{ backgroundColor: team.color }}
        />

        <h2
          className="mt-4 text-2xl font-bold"
          style={{ color: team.color }}
        >
          {team.name}
        </h2>

        <p className="mt-2 text-gray-500">
          Score: {team.score}
        </p>
      </div>
    </motion.div>
  );
}