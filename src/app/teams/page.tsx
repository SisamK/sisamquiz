"use client";

import { useState } from "react";
import TeamCard from "@/components/game/TeamCard";
import { teams } from "@/data/teams";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";


export default function TeamPage() {

  const router = useRouter();


  const createHouseOrder =
    useGameStore(
      (state) => state.createHouseOrder
    );


  const [shuffledTeams, setShuffledTeams] =
    useState(teams);


  const [isShuffled, setIsShuffled] =
    useState(false);



  function shuffleHouses(){

    const shuffled =
      [...teams]
      .sort(
        () => Math.random() - 0.5
      );


    setShuffledTeams(shuffled);

    setIsShuffled(true);

  }



  function beginGame(){

    if(!isShuffled){

      alert(
        "Please shuffle houses first 🎲"
      );

      return;

    }


    createHouseOrder(
      shuffledTeams.map(team=>({
        ...team,
        score:0
      }))
    );


    router.push("/quiz");

  }



  return (

    <main
      className="
      min-h-screen
      bg-gradient-to-b
      from-sky-200
      to-yellow-100
      p-10
      "
    >


      <h1
        className="
        text-center
        text-5xl
        font-bold
        text-indigo-700
        "
      >
        🐼 Quiz Battle Houses
      </h1>


      <p
        className="
        mt-3
        text-center
        text-xl
        font-semibold
        text-indigo-900
        "
      >
        Meet the teams joining today's challenge! 🌈
      </p>




      {/* HOUSE PREVIEW */}

      <div
        className="
        mx-auto
        mt-10
        grid
        max-w-4xl
        grid-cols-2
        gap-6
        "
      >

        {
          teams.map((team)=>(

            <div
              key={team.id}
              className="
              rounded-3xl
              p-6
              text-center
              text-white
              shadow-xl
              "
              style={{
                backgroundColor: team.color,
                boxShadow:
                  `0 0 20px ${team.color}`
              }}
            >

              <div className="text-5xl">
                🏠
              </div>


              <h2
                className="
                mt-2
                text-2xl
                font-extrabold
                "
              >
                {team.name}
              </h2>


              <p className="mt-1 text-lg">
                Ready to win! ⭐
              </p>


            </div>

          ))
        }

      </div>





      {/* SHUFFLE BUTTON */}

      <div className="mt-12 text-center">

        <button

          onClick={shuffleHouses}

          className="
          rounded-full
          bg-purple-600
          px-10
          py-5
          text-2xl
          font-bold
          text-white
          shadow-xl
          hover:scale-105
          transition
          "
        >

          🔀 Shuffle Houses

        </button>

      </div>





      {/* SHUFFLED RESULT */}

      {
        isShuffled && (

        <div
          className="
          mx-auto
          mt-12
          grid
          max-w-5xl
          grid-cols-2
          gap-8
          "
        >

          {
            shuffledTeams.map(
              (team,index)=>(

              <div
                key={team.id}
                className="relative"
              >

                <div
                  className="
                  absolute
                  -top-4
                  left-4
                  z-10
                  rounded-full
                  bg-white
                  px-4
                  py-2
                  font-bold
                  shadow
                  "
                >

                  #{index + 1}

                </div>


                <TeamCard team={team}/>


              </div>

            ))
          }


        </div>

        )
      }







      {/* START BUTTON */}

      <div
        className="
        mt-16
        text-center
        "
      >

        <button

          onClick={beginGame}

          className="
          rounded-full
          bg-green-600
          px-12
          py-5
          text-2xl
          font-bold
          text-white
          shadow-xl
          hover:scale-105
          transition
          "
        >

          ▶ Start Game

        </button>


      </div>



    </main>

  );

}