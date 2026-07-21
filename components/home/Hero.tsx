"use client";

import { motion } from "framer-motion";
import StartButton from "./StartBUtton";
import FloatingCloud from "./FloatingCloud";

export default function Hero() {
  return (

    <section
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden

        bg-gradient-to-br
        from-sky-200
        via-cyan-100
        to-yellow-100
      "
    >

      {/* Background glow bubbles */}

      <div
        className="
          absolute
          top-20
          left-20
          h-72
          w-72
          rounded-full
          bg-teal-300/30
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-20
          right-20
          h-80
          w-80
          rounded-full
          bg-purple-300/30
          blur-3xl
        "
      />



      {/* Floating Clouds */}

      <FloatingCloud top="10%" left="10%" />
      <FloatingCloud top="25%" left="80%" />
      <FloatingCloud top="70%" left="20%" />
      <FloatingCloud top="80%" left="75%" />



      {/* Main Glass Card */}

      <motion.div

        initial={{
          opacity:0,
          y:40
        }}

        animate={{
          opacity:1,
          y:0
        }}

        transition={{
          duration:0.8
        }}

        className="
          z-10

          max-w-5xl
          mx-6

          rounded-[3rem]

          bg-white/30

          backdrop-blur-2xl

          border
          border-white/50

          shadow-[0_30px_80px_rgba(0,0,0,0.15)]

          p-12

          text-center
        "
      >



        <motion.h1

          initial={{
            scale:0.7,
            rotateX:-30
          }}

          animate={{
            scale:1,
            rotateX:0
          }}

          transition={{
            duration:0.8,
            type:"spring"
          }}

          className="
            text-5xl
            md:text-6xl

            font-black

            leading-tight

            bg-gradient-to-r
            from-indigo-600
            via-purple-600
            to-teal-500

            bg-clip-text

            text-transparent

            drop-shadow-[0_10px_20px_rgba(79,70,229,0.25)]
          "
        >

          Shree Narainapur Basic School
          <br />

          Quiz Game 🎮

        </motion.h1>




        <motion.p

          initial={{
            opacity:0,
            y:20
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            delay:0.5
          }}

          className="
            mt-6

            text-2xl

            font-semibold

            text-gray-700
          "
        >

          Learn • Play • Win ✨

        </motion.p>




        {/* Start Button Glass Area */}

        <motion.div

          initial={{
            opacity:0,
            scale:0.8
          }}

          animate={{
            opacity:1,
            scale:1
          }}

          transition={{
            delay:0.8
          }}

          className="
            mt-10

            inline-block

            rounded-full

            bg-white/20

            backdrop-blur-xl

            p-3

            border
            border-white/50

            shadow-[0_20px_40px_rgba(0,0,0,.15)]
          "
        >

          <StartButton />

        </motion.div>



      </motion.div>



    </section>

  );
}