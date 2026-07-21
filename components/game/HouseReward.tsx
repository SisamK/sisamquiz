"use client";

import { motion } from "framer-motion";


type Props = {
  color?: string;
};



export default function HouseReward({
  color
}: Props) {


  function getReward(){

    switch(color){

      case "red":
        return "❤️";

      case "green":
        return "🍀";

      case "yellow":
        return "🌻";

      case "blue":
        return "🐋";

      default:
        return "⭐";

    }

  }



  return (

    <motion.div

      initial={{
        opacity:0,
        scale:0
      }}

      animate={{
        opacity:1,
        scale:1
      }}

      exit={{
        opacity:0
      }}

      transition={{
        duration:0.4
      }}

      className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      pointer-events-none
      "

    >


      <motion.div

        animate={{

          y:[
            0,
            -40,
            0
          ],

          rotate:[
            -10,
            10,
            -10
          ]

        }}

        transition={{

          repeat:Infinity,

          duration:0.8

        }}

        className="
        text-[140px]
        "

      >

        {getReward()}

      </motion.div>



    </motion.div>

  );

}