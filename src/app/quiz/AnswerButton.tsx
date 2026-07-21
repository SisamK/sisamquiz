import React from "react";

interface AnswerButtonProps {
  option: string;
  index: number;
  selectedAnswer: number | null;
  correctAnswer: number;
  onClick: () => void;
}

export default function AnswerButton({
  option,
  index,
  selectedAnswer,
  correctAnswer,
  onClick,
}: AnswerButtonProps) {
  const isSelected = selectedAnswer === index;
  const isCorrect = correctAnswer === index;

  let buttonStyle =
    "w-full rounded-xl p-4 text-lg font-semibold transition bg-blue-500 text-white hover:bg-blue-600";

  if (selectedAnswer !== null) {
    if (isCorrect) {
      buttonStyle =
        "w-full rounded-xl p-4 text-lg font-semibold bg-green-500 text-white";
    } else if (isSelected) {
      buttonStyle =
        "w-full rounded-xl p-4 text-lg font-semibold bg-red-500 text-white";
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={selectedAnswer !== null}
      className={buttonStyle}
    >
      {option}
    </button>
  );
}