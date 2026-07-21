interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({
  current,
  total,
}: ProgressBarProps) {
  const progress =
    ((current + 1) / total) * 100;

  return (
    <div className="w-full">
      <div className="mb-2 text-center font-semibold">
        Question {current + 1} / {total}
      </div>

      <div className="h-4 rounded-full bg-gray-200">
        <div
          className="h-4 rounded-full bg-green-500"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}