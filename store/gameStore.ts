import { create } from "zustand";
import { Team } from "@/types/team";


type Direction =
  | "clockwise"
  | "anticlockwise";


type GamePhase =
  | "shuffle"
  | "clockwise"
  | "anticlockwise"
  | "scoreboard"
  | "bonus"
  | "finished";



interface GameState {

  teams: Team[];

  houseOrder: Team[];

  currentHouseIndex: number;

  round: number;

  direction: Direction;

  phase: GamePhase;

  questionNumber: number;


  createHouseOrder:
    (teams: Team[]) => void;


  startClockwise:
    () => void;


  startAntiClockwise:
    () => void;


  nextHouse:
    () => void;


  addScore:
    (
      teamId:string,
      points:number
    ) => void;


  nextPhase:
    () => void;


  resetGame:
    () => void;

}




export const useGameStore =
create<GameState>((set)=>({


  teams: [],

  houseOrder: [],

  currentHouseIndex:0,

  round:1,

  direction:"clockwise",

  phase:"shuffle",

  questionNumber:0,



  // after shuffle button
  createHouseOrder:(teams)=>{

    set({

      teams,

      houseOrder:teams,

      currentHouseIndex:0,

      round:1,

      direction:"clockwise",

      phase:"clockwise",

      questionNumber:1,

    });

  },




  startClockwise:()=>{

    set({

      phase:"clockwise",

      direction:"clockwise",

      currentHouseIndex:0,

    });

  },




  startAntiClockwise:()=>{

    set((state)=>({

      phase:"anticlockwise",

      direction:"anticlockwise",

      currentHouseIndex:
        state.houseOrder.length - 1,

    }));

  },





  nextHouse:()=>{

    set((state)=>{


      let nextIndex =
        state.currentHouseIndex;



      let nextQuestion =
        state.questionNumber + 1;




      // CLOCKWISE TURN

      if(
        state.phase === "clockwise"
      ){

        nextIndex++;



        // finished 4 clockwise questions

        if(
          nextIndex >=
          state.houseOrder.length
        ){

          return {

            phase:"anticlockwise",

            direction:"anticlockwise",

            currentHouseIndex:
              state.houseOrder.length - 1,


            questionNumber:
              nextQuestion,

          };

        }

      }




      // ANTI CLOCKWISE TURN

      else if(
        state.phase === "anticlockwise"
      ){


        nextIndex--;



        // finished 4 anti clockwise questions

        if(
          nextIndex < 0
        ){

          return {

            phase:"scoreboard",

            questionNumber:
              nextQuestion,

          };

        }

      }




      return {

        currentHouseIndex:
          nextIndex,


        questionNumber:
          nextQuestion,

      };


    });

  },







  addScore:(teamId,points)=>{


    set((state)=>({


      teams:

      state.teams.map(team=>

        team.id === teamId

        ?

        {

          ...team,

          score:
            team.score + points

        }

        :

        team

      )


    }));

  },








  nextPhase: () => {

set((state)=>{

// scoreboard finished

if(state.phase==="scoreboard"){

// after round 7

if(state.round===7){

return{

phase:"bonus",

questionNumber:1,

};

}

// otherwise next round

return{

round:state.round+1,

phase:"clockwise",

direction:"clockwise",

currentHouseIndex:0,

questionNumber:1,

};

}

// bonus finished

if(state.phase==="bonus"){

return{

phase:"finished"

};

}

return{};

});

},








  resetGame:()=>set({

    teams:[],

    houseOrder:[],

    currentHouseIndex:0,

    round:1,

    direction:"clockwise",

    phase:"shuffle",

    questionNumber:0,

  }),



}));