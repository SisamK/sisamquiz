import { create } from "zustand";
import { Question } from "@/types/question";

interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  selectedAnswer: number | null;
  isFinished: boolean;

  setQuestions: (questions: Question[]) => void;
  answerQuestion: (answer: number) => void;
  nextQuestion: () => void;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  questions: [],
  currentIndex: 0,
  score: 0,
  selectedAnswer: null,
  isFinished: false,

  setQuestions: (questions) =>
    set({
      questions,
      currentIndex: 0,
      score: 0,
      isFinished: false,
    }),

  answerQuestion: (answer) =>
    set((state) => {
      const currentQuestion =
        state.questions[state.currentIndex];

      const correct =
        currentQuestion.answer === answer;

      return {
        selectedAnswer: answer,
        score: correct
          ? state.score + currentQuestion.points
          : state.score,
      };
    }),

  nextQuestion: () =>
    set((state) => {
      const next = state.currentIndex + 1;

      if (next >= state.questions.length) {
        return {
          isFinished: true,
        };
      }

      return {
        currentIndex: next,
        selectedAnswer: null,
      };
    }),

  resetQuiz: () =>
    set({
      currentIndex: 0,
      score: 0,
      selectedAnswer: null,
      isFinished: false,
    }),
}));