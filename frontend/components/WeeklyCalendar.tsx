"use client";

const getWeekDates = (date: Date) => {
  const current = new Date(date);
  const day = current.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(current);
  monday.setDate(current.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
};

const isSameDate = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const formatDate = (date: Date) =>
  `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  date: string;
}

interface Props {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  currentWeek: Date;
  setCurrentWeek: (date: Date) => void;
  todos: Todo[];
}

export default function WeeklyCalendar({ selectedDate, setSelectedDate, currentWeek, setCurrentWeek, todos }: Props) {
  const weekDates = getWeekDates(currentWeek);
  const dayNames = ["월", "화", "수", "목", "금", "토", "일"];

  const getTodoCount = (date: Date) =>
    todos.filter((todo) => isSameDate(new Date(todo.date), date)).length;

  return (
    <div>
      <div className="flex items-center justify-center gap-5 mb-6">
        <button
          className="w-10 h-10 rounded-lg cursor-pointer bg-[#672be0] text-white hover:opacity-80"
          onClick={() => {
            const prev = new Date(currentWeek);
            prev.setDate(prev.getDate() - 7);
            setCurrentWeek(prev);
          }}
        >◀</button>

        <h1 className="min-w-45 text-2xl font-bold text-center text-gray-600">
          {formatDate(weekDates[0])} ~ {formatDate(weekDates[6])}
        </h1>

        <button
          className="w-10 h-10 rounded-lg cursor-pointer bg-[#672be0] text-white hover:opacity-80"
          onClick={() => {
            const next = new Date(currentWeek);
            next.setDate(next.getDate() + 7);
            setCurrentWeek(next);
          }}
        >▶</button>
      </div>

      <div className="flex flex-row items-center justify-center gap-5 text-gray-500">
        {weekDates.map((date, index) => {
          const isSelected = isSameDate(date, selectedDate);
          const isToday = isSameDate(date, new Date());
          const todoCount = getTodoCount(date);
          const cardClass = isSelected
            ? "bg-[#672be0] text-white shadow-xl"
            : todoCount > 0
              ? "bg-[#f1ebff] hover:bg-purple-200"
              : "bg-white hover:bg-purple-50";

          return (
            <button
              key={index}
              onClick={() => setSelectedDate(date)}
              className={`flex flex-col items-center justify-center w-20 h-25 rounded-xl pt-3 pb-4 px-8 cursor-pointer transition-colors duration-100 ${cardClass}`}
            >
              {isToday && <p className="text-[10px] font-bold text-purple-400">TODAY</p>}
              <p>{dayNames[index]}</p>
              <p className="font-bold">{date.getDate()}</p>
              <p className="text-gray-400 text-xs">{todoCount}</p>
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-center text-gray-500 mb-5">
        {formatDate(selectedDate)}의 할 일
      </p>
    </div>
  );
}