import { create } from "zustand";
import type { Question } from "@/src/lib/questions";


interface QuizState {

  questions: Question[];

  currentIndex: number;

  selectedAnswer: number | null;

  setQuestions: (questions: Question[]) => void;

  answerQuestion: (index:number) => void;

  nextQuestion: () => void;

  resetQuiz: () => void; // added

}


export const useQuizStore = create<QuizState>((set)=>({

  questions: [],

  currentIndex: 0,

  selectedAnswer: null,


  setQuestions: (questions) =>
    set({
      questions
    }),


  answerQuestion: (index) =>
    set({
      selectedAnswer: index
    }),


  nextQuestion: () =>
    set((state)=>({

      currentIndex:
        state.currentIndex + 1,

      selectedAnswer: null

    })),


  resetQuiz: () =>
    set({

      questions: [],

      currentIndex: 0,

      selectedAnswer: null

    })

}));