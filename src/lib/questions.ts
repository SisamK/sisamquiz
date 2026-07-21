import questions from "@/data/question.json";

export interface Question {
  question: string;
  options: string[];
  answer: number;
  points: number;
  display: {
    emoji: string;
  };
}

export function getQuestions(): Question[] {
  return questions as Question[];
}