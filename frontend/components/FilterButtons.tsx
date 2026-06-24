"use client";

interface Props {
  filter: string;
  setFilter: (filter: string) => void;
}

export default function FilterButtons({ filter, setFilter }: Props) {
  const buttons = [
    { value: "all", label: "전체" },
    { value: "active", label: "진행 중" },
    { value: "completed", label: "완료" },
  ];

  return (
    <div className="flex justify-between gap-6 mb-4">
      {buttons.map(({ value, label }) => (
        <button
          key={value}
          className={`flex-1 text-[15px] py-2.75 rounded-3xl cursor-pointer transition-colors duration-100
            ${filter === value
              ? "bg-[#672be0] text-white shadow-md"
              : "bg-[#f1ebff] text-[#555] hover:bg-[#672be0] hover:text-white"}`}
          onClick={() => setFilter(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}