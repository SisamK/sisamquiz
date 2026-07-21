interface ScoreBoardProps {
  score: number;
}

export default function ScoreBoard({
  score,
}: ScoreBoardProps) {
  return (
    <div className="rounded-xl bg-yellow-100 p-4 text-center">
      <h2 className="text-xl font-bold">
        ⭐ Score: {score}
      </h2>
    </div>
  );
}