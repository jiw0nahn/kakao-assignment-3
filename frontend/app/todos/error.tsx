"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-purple-50 flex justify-center items-center">
      <div className="bg-white rounded-2xl py-10 px-15 shadow-2xl text-center">
        <h2 className="text-2xl font-bold text-red-500 mb-4">오류가 발생했습니다</h2>
        <p className="text-gray-500 mb-6">{error.message}</p>
        <button
          className="bg-[#672be0] text-white rounded-lg px-6 py-3 font-bold hover:opacity-90"
          onClick={reset}
        >
          다시 시도
        </button>
      </div>
    </div>
  );
}