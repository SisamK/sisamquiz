export type QuestionType =
  | "single-image"
  | "counting"
  | "math"
  | "flags"
  | "science"
  | "text";

export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: number;

  category: string;

  type: QuestionType;

  difficulty: Difficulty;

  question: {
    en: string;
    ne?: string;
  };

  // Used for a single image question
  image?: string;

  // Used for counting or multiple-image questions
  images?: string[];

  options: {
    en: string;
    ne?: string;
  }[];

  // Index of the correct option
  answer: number;

  // Normally 10, bonus questions can be 20 or 30
  points: number;

  // Optional explanation shown after the answer
  explanation?: {
    en: string;
    ne?: string;
  };
}