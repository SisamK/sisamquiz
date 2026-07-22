"use client";

import { useEffect, useState } from "react";

import { getQuestions } from "@/src/lib/questions";

import { useQuizStore } from "@/store/quizStore";
import { useGameStore } from "@/store/gameStore";

import QuickScoreboard from "@/components/game/QuickScoreBoard";
import HouseReward from "@/components/game/HouseReward";
import FinalLeaderBoard from "@/components/game/FinalLeaderBoard";
import CountdownTimer from "@/components/game/CountdownTimer";


function getSoftColor(color?: string) {

  switch(color){

    case "red":
      return "#fee2e2";

    case "blue":
      return "#dbeafe";

    case "green":
      return "#dcfce7";

    case "yellow":
      return "#fef9c3";

    default:
      return "#ffffff";

  }

}



export default function QuizPage() {


  const [showReward,setShowReward] =
    useState(false);



  const {
    questions,
    currentIndex,
    setQuestions,
    answerQuestion,
    nextQuestion,
    selectedAnswer,
  } = useQuizStore();




  const {
    houseOrder,
    currentHouseIndex,
    phase,
    addScore,
    nextHouse,

  } = useGameStore();




  const currentHouse =
    houseOrder[currentHouseIndex];




  useEffect(()=>{

    if(!questions.length){

      setQuestions(
        getQuestions()
      );

    }

  },[
    questions.length,
    setQuestions
  ]);




  if(phase === "scoreboard"){

    return (

      <main className="h-screen p-6">

        <QuickScoreboard />

      </main>

    );

  }




  if(currentIndex >= questions.length){

    return (

      <main className="h-screen p-6">

        <FinalLeaderBoard />

      </main>

    );

  }




  const question =
    questions[currentIndex];




  function handleAnswer(index:number){


    answerQuestion(index);



    if(
      index === question.answer &&
      currentHouse
    ){

      addScore(
        currentHouse.id,
        question.points
      );


      setShowReward(true);


      setTimeout(()=>{

        setShowReward(false);

      },1500);

    }

  }




  function handleNext(){

    nextQuestion();

    nextHouse();

  }



  function handleTimeUp(){


    if(selectedAnswer !== null)
      return;



    answerQuestion(-1);



    setTimeout(()=>{

      nextQuestion();

      nextHouse();


    },1500);


  }
    return (

    <main

      className="
      h-screen
      w-full
      p-3
      flex
      flex-col
      overflow-hidden
      transition-all
      duration-700
      "

      style={{

        backgroundColor:

          getSoftColor(
            currentHouse?.color
          )

      }}

    >




      {
        showReward && (

          <HouseReward

            color={
              currentHouse?.color
            }

          />

        )
      }






      {
        currentHouse && (

          <div

            className="
            mx-auto
            mb-3
            w-full
            max-w-lg
            rounded-3xl
            p-3
            text-center
            text-white
            shadow-xl
            "

            style={{

              backgroundColor:
                currentHouse.color,


              boxShadow:
                `0 0 20px ${currentHouse.color}`

            }}

          >


            <h1
              className="
              text-2xl
              font-extrabold
              "
            >

              🏠 {currentHouse.name}

            </h1>



            <p
              className="
              mt-1
              text-base
              font-bold
              "
            >

              {
                phase === "clockwise"

                ?

                "🔄 Clockwise Turn"

                :

                "🔁 Anti-clockwise Turn"

              }

            </p>



          </div>

        )
      }







      <div
        className="
        flex
        justify-center
        mb-2
        "
      >

        <CountdownTimer

          key={currentIndex}

          seconds={20}

          paused={
            selectedAnswer !== null
          }

          onTimeUp={
            handleTimeUp
          }

        />

      </div>






      <div

        className="
        text-center
        flex-shrink-0
        "

      >



        <h2

          className="
          text-xl
          font-bold
          text-black
          "

        >

          Question {currentIndex + 1}

        </h2>





        <div

          className="
          my-2
          text-5xl
          "

        >

          {question.display.emoji}

        </div>





        <h1

          className="
          text-xl
          font-extrabold
          text-black
          "

        >

          {question.question}

        </h1>



      </div>
            <div

        className="
        mx-auto
        mt-4
        w-full
        max-w-4xl
        grid
        grid-cols-2
        gap-3
        "

      >


        {
          question.options.map(

            (option,index)=>(


              <button

                key={index}


                onClick={() =>
                  handleAnswer(index)
                }


                disabled={
                  selectedAnswer !== null
                }



                className="
                rounded-2xl
                p-3
                text-lg
                font-extrabold
                text-black
                shadow-lg
                transition
                hover:scale-105
                "



                style={{


                  backgroundColor:


                    selectedAnswer !== null


                    ?


                      index === question.answer


                      ?


                      "#86efac"



                      :



                      selectedAnswer !== -1 &&
                      index === selectedAnswer


                      ?


                      "#fca5a5"



                      :



                      "#ffffff"



                    :



                    getSoftColor(
                      currentHouse?.color
                    ),





                  boxShadow:


                    currentHouse?.color


                    ?


                    `0 0 15px ${currentHouse.color}`


                    :


                    "0 0 10px #ccc"



                }}



              >


                {option}





                {


                  selectedAnswer !== null &&

                  index === question.answer &&


                  (

                    <span className="ml-2">

                      ✅

                    </span>

                  )


                }



              </button>


            )


          )

        }


      </div>








      {

        selectedAnswer !== null && (


          <div

            className="
            mt-3
            text-center
            text-2xl
            font-extrabold
            text-black
            "

          >

            {


              selectedAnswer === -1


              ?


              "⏰ Time's Up!"



              :



              selectedAnswer === question.answer


              ?


              "🎉 Correct!"



              :



              "😊 Keep Learning!"



            }


          </div>


        )

      }
            {


        selectedAnswer !== null && (


          <div

            className="
            mt-3
            flex
            justify-center
            "

          >


            <button


              onClick={handleNext}



              className="
              rounded-full
              bg-green-600
              px-8
              py-3
              text-lg
              font-bold
              text-white
              shadow-xl
              transition
              hover:scale-105
              "

            >


              Next Question →


            </button>


          </div>


        )


      }




    </main>

  );

}
