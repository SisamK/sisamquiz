import questions from "@/data/question.json";
import { generateQuestions } from "./aiService";


// Get all local questions
export function getAllQuestions() {
  return questions;
}


// Get questions from JSON by class group
// Temporary: JSON questions don't have gradeGroup yet
export function getQuestionsByGrade(
  gradeGroup: string
) {
  return questions;
}


// Get random questions from JSON
export function getRandomQuestions(
  gradeGroup: string,
  count: number
) {
  const filtered = getQuestionsByGrade(gradeGroup);

  return filtered
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
}


// Generate questions using Gemini
export async function getAIQuestions(
  gradeGroup: "class_1_3" | "class_4_5" | "class_6_8",
  count: number = 20
) {
  const aiQuestions = await generateQuestions({
    gradeGroup,
    count,
  });

  return aiQuestions;
}


// Get quiz questions
export async function getQuizQuestions(
  gradeGroup: "class_1_3" | "class_4_5" | "class_6_8",
  count: number,
  useAI = false
) {

  if (useAI) {
    return await getAIQuestions(
      gradeGroup,
      count
    );
  }

  return getRandomQuestions(
    gradeGroup,
    count
  );
}