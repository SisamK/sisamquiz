"use client";

import { Question } from "@/types/question";

type Props = {
  question?: Question;
};

export default function QuestionCard({ question }: Props) {

  if (!question) {
    return null;
  }

  return (
    <div
      className="
      mb-10
      rounded-3xl
      bg-white
      p-8
      text-center
      shadow-xl
      "
    >

      <div className="mb-6 text-7xl">
        {question.display.emoji}
      </div>

      <h1
        className="
        text-3xl
        font-extrabold
        text-black
        "
      >
        {question.question}
      </h1>

    </div>
  );
}