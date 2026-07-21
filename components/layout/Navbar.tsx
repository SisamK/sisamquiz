"use client";

import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { useQuizStore } from "@/store/quizStore";
import Link from "next/link";

export default function Navbar() {

  const router = useRouter();

  const resetGame = useGameStore(
    (state) => state.resetGame
  );

  const resetQuiz = useQuizStore(
    (state) => state.resetQuiz
  );


  function quitGame() {

    const confirmQuit =
      window.confirm(
        "Quit the game and go home?"
      );


    if(confirmQuit){

      resetGame();
      resetQuiz();

      router.push("/");

    }

  }


  const glassButton = `
    relative
    overflow-hidden
    rounded-full
    px-6
    py-2.5
    font-bold
    backdrop-blur-xl
    border
    border-white/50
    shadow-lg
    transition-all
    duration-300
    hover:-translate-y-1
    hover:scale-105
    active:scale-95
  `;


  return (

    <nav
      className="
        flex
        items-center
        justify-between
        px-6
        py-4
        bg-white/30
        backdrop-blur-2xl
        border-b
        border-white/40
        shadow-xl
      "
    >


      {/* HOME */}
      <button
        onClick={() => router.push("/")}
        className={`
          ${glassButton}
          text-sky-900
          bg-sky-300/25
          shadow-[0_8px_30px_rgba(56,189,248,0.35)]
        `}
      >
        <span className="relative z-10">
          🏠 Home
        </span>

        <span className="
          absolute
          inset-0
          bg-gradient-to-br
          from-white/50
          via-transparent
          to-transparent
        "/>

      </button>



      {/* SISQUIZ */}
      <Link
        href="/ai-game"
        className={`
          ${glassButton}
          text-teal-900
          bg-teal-300/25
          border-teal-200/50
          shadow-[0_8px_35px_rgba(20,184,166,0.45)]
        `}
      >

        <span className="relative z-10">
          ✨ SISQuiz
        </span>


        <span
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-white/60
            via-transparent
            to-transparent
          "
        />


        <span
          className="
            absolute
            -left-full
            top-0
            h-full
            w-1/2
            rotate-12
            bg-white/40
            transition-all
            duration-700
            hover:left-full
          "
        />

      </Link>



      {/* TITLE */}
      <h1
        className="
          text-xl
          font-extrabold
          text-indigo-700
          drop-shadow
        "
      >
        Quiz Game
      </h1>



      {/* QUIT */}
      <button
        onClick={quitGame}
        className={`
          ${glassButton}
          text-rose-900
          bg-rose-300/25
          shadow-[0_8px_30px_rgba(251,113,133,0.4)]
        `}
      >

        <span className="relative z-10">
          ❌ Quit
        </span>

        <span className="
          absolute
          inset-0
          bg-gradient-to-br
          from-white/50
          via-transparent
          to-transparent
        "/>

      </button>


    </nav>

  );
}