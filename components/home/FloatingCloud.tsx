"use client";

import { motion } from "framer-motion";

type Props = {
  top: string;
  left: string;
  size?: string;
};

export default function FloatingCloud({
  top,
  left,
  size = "w-32",
}: Props) {
  return (
    <motion.div
      className={`absolute ${size}`}
      style={{
        top,
        left,
      }}
      animate={{
        x: [0, 40, 0],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
      }}
    >
      ☁️
    </motion.div>
  );
}