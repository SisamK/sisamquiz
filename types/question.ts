export interface Question {
  id: number;

  type: string;

  display: {
    emoji?: string;
    flag?: string;
    count?: number;
    left?: number;
    right?: number;
    operation?: string;
  };

  question: string;

  options: string[];

  answer: number;

  points: number;
}