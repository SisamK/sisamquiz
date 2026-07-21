"use client";

import { useState } from "react";
import { Team } from "@/types/team";
import { useGameStore } from "@/store/gameStore";

type Props = {
  teams: Team[];
};

export default function HouseShuffle({ teams }: Props) {

  const createHouseOrder =
    useGameStore(
      (state) => state.createHouseOrder
    );


  const [shuffling, setShuffling] =
    useState(false);



  function shuffle(){

    setShuffling(true);


    setTimeout(()=>{

      const shuffled =
        [...teams]
        .sort(
          () => Math.random() - 0.5
        );


      createHouseOrder(shuffled);


      setShuffling(false);


    },1500);

  }



  return (

    <div className="text-center">

      <button
        onClick={shuffle}
        className="
        rounded-full
        bg-purple-600
        px-10
        py-5
        text-2xl
        font-bold
        text-white
        shadow-xl
        "
      >

        {shuffling
          ? "🔄 Shuffling..."
          : "🎲 Shuffle Houses"
        }

      </button>


    </div>

  );
}