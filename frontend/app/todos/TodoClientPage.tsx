"use client";

import { useState } from "react";
import WeeklyCalendar from "@/components/WeeklyCalendar";
import FilterButtons from "@/components/FilterButtons";
import TodoInput from "@/components/TodoInput";
import TodoList from "@/components/TodoList";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  date: string;
}

const isSameDate = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export default function TodoClientPage({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [filter, setFilter] = useState("all");

  const addTodo = async (title: string) => {
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, completed: false, date: selectedDate.toISOString() }),
    });
    const newTodo = await res.json();
    setTodos((prev) => [...prev, newTodo]);
  };

  const deleteTodo = async (id: number) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTodo = async (id: number) => {
    const todo = todos.find((t) => t.id === id)!;
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const editTodo = async (id: number, newTitle: string) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const filteredTodos = todos.filter((todo) => {
    if (!isSameDate(new Date(todo.date), selectedDate)) return false;
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-purple-50 flex justify-center items-center font-[Pretendard]">
      <div className="min-w-200 bg-white rounded-2xl py-10 px-15 shadow-2xl">
        <h1 className="mb-5 text-[#672be0] text-4xl font-extrabold">Todo List</h1>

        <WeeklyCalendar
          currentWeek={currentWeek}
          setCurrentWeek={setCurrentWeek}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          todos={todos}
        />

        <TodoInput onAddTodo={addTodo} />
        <FilterButtons filter={filter} setFilter={setFilter} />
        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onEdit={editTodo}
        />
      </div>
    </div>
  );
}