"use client";

import { useGameStore } from "@/store/gameStore";
import { motion } from "framer-motion";


export default function QuickScoreBoard() {


  const teams = useGameStore(
    state => state.teams
  );


  const nextPhase = useGameStore(
    state => state.nextPhase
  );



  return (

    <main className="
      min-h-screen
      bg-gradient-to-b
      from-sky-200
      to-yellow-100
      p-10
    ">


      <h1 className="
        text-center
        text-5xl
        font-extrabold
        text-indigo-700
      ">

        🏆 Round Score Board

      </h1>





      <div className="
        mx-auto
        mt-12
        grid
        max-w-5xl
        grid-cols-2
        gap-8
      ">


      {
        teams.map(team => (

          <motion.div

            key={team.id}

            whileHover={{
              scale:1.05
            }}

            className="
            rounded-3xl
            bg-white
            p-8
            text-center
            shadow-2xl
            "

            style={{

              boxShadow:
              `0 0 30px ${team.color}`

            }}

          >


            <div

              className="
              mx-auto
              h-20
              w-20
              rounded-full
              "

              style={{

                backgroundColor:
                team.color

              }}

            />



            <h2 className="
              mt-5
              text-3xl
              font-bold
            "

            style={{
              color:team.color
            }}

            >

              {team.name}

            </h2>




            <div className="
              mt-5
              rounded-2xl
              bg-gray-100
              p-5
            ">


              <p className="
                text-6xl
                font-black
                text-black
              ">

                {team.score}

              </p>


              <p className="text-gray-500">

                POINTS

              </p>


            </div>


          </motion.div>


        ))

      }


      </div>





      <div className="
        mt-12
        text-center
      ">


      <button

        onClick={nextPhase}

        className="
        rounded-full
        bg-purple-600
        px-12
        py-5
        text-2xl
        font-bold
        text-white
        shadow-xl
        hover:scale-105
        "

      >

        Continue ▶

      </button>


      </div>



    </main>

  );

}