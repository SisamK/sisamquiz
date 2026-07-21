"use client";

import { useGameStore } from "@/store/gameStore";


export default function CurrentHouse(){

 const houseOrder =
   useGameStore(
    state=>state.houseOrder
   );


 const currentIndex =
   useGameStore(
    state=>state.currentHouseIndex
   );


 const currentHouse =
   houseOrder[currentIndex];


 if(!currentHouse){
   return null;
 }


 return (

  <div
   className="
   mx-auto
   w-fit
   rounded-3xl
   px-10
   py-5
   text-center
   shadow-xl
   "
   style={{
    backgroundColor:
      currentHouse.color
   }}
  >

    <h2 className="
      text-3xl
      font-bold
      text-white
    ">
      🏠 {currentHouse.name}
    </h2>


    <p className="text-white">
      Your Turn!
    </p>


  </div>

 );

}