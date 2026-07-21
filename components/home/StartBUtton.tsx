"use client";

import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function StartButton() {
  const router = useRouter();

  return (
    <motion.button
      onClick={() => router.push("/teams")}
      whileHover={{
        scale: 1.08,
        rotate: -2,
      }}
      whileTap={{
        scale: 0.94,
      }}
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
      className="
      group
      relative
      flex
      items-center
      gap-3
      rounded-full
      bg-gradient-to-r
      from-pink-500
      via-fuchsia-500
      to-purple-500
      px-10
      py-5
      text-2xl
      font-bold
      text-white
      shadow-2xl
      overflow-hidden
      "
    >
      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 bg-white/20"
        initial={{ x: "-120%" }}
        animate={{ x: "150%" }}
        transition={{
          repeat: Infinity,
          duration: 2.5,
          ease: "linear",
        }}
        style={{
          transform: "skewX(-25deg)",
        }}
      />

      <Play className="relative z-10 h-7 w-7 fill-white" />

      <span className="relative z-10">
        Start Game
      </span>

      <Sparkles className="relative z-10 h-6 w-6" />
    </motion.button>
  );
}