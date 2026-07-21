"use client";

type Props = {
  houseName: string;
  houseColor: string;
  onContinue: () => void;
};

export default function TimeUpModal({
  houseName,
  houseColor,
  onContinue,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

      <div className="w-[500px] rounded-3xl bg-white p-10 text-center shadow-2xl">

        <div className="text-7xl">⏰</div>

        <h1 className="mt-4 text-4xl font-black text-red-600">
          TIME'S UP!
        </h1>

        <p
          className="mt-6 text-2xl font-bold"
          style={{ color: houseColor }}
        >
          {houseName}
        </p>

        <p className="mt-2 text-xl text-gray-700">
          didn't answer in time.
        </p>

        <button
          onClick={onContinue}
          className="mt-8 rounded-full bg-blue-600 px-10 py-4 text-xl font-bold text-white shadow-lg hover:scale-105 transition"
        >
          ➜ Pass to Next House
        </button>

      </div>

    </div>
  );
}