"use client";

import { Question } from "@/types/question";

type Props = {
  question?: Question;
  selectedAnswer: number | null;
  houseColor?: string;
  onAnswer: (index: number) => void;
};

function getSoftColor(color?: string) {

  switch (color) {

    case "red":
      return "#fee2e2";

    case "green":
      return "#dcfce7";

    case "blue":
      return "#dbeafe";

    case "yellow":
      return "#fef9c3";

    default:
      return "#ffffff";

  }

}

export default function AnswerGrid({
  question,
  selectedAnswer,
  houseColor,
  onAnswer,
}: Props) {

  if (!question) {
    return null;
  }

  return (

    <div
      className="
      mx-auto
      mt-10
      grid
      max-w-xl
      gap-5
      "
    >

      {question.options.map((option, index) => (

        <button

          key={index}

          onClick={() => onAnswer(index)}

          disabled={selectedAnswer !== null}

          className="
          rounded-2xl
          p-5
          text-xl
          font-extrabold
          text-black
          shadow-lg
          transition
          hover:scale-105
          "

          style={{

            backgroundColor:

              selectedAnswer !== null

                ? index === question.answer
                  ? "#86efac"
                  : index === selectedAnswer
                  ? "#fca5a5"
                  : "#ffffff"

                : getSoftColor(houseColor),

            boxShadow: `0 0 18px ${houseColor ?? "#ccc"}`

          }}

        >

          {option}

        </button>

      ))}

    </div>

  );

}