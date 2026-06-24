"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  date: string;
}

export default function EditTodoForm({ todo }: { todo: Todo }) {
  const [title, setTitle] = useState(todo.title);
  const router = useRouter();

  const handleSave = async () => {
    await fetch(`http://localhost:8000/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    router.push("/todos");
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        className="p-3 border border-[#ddd] rounded-xl text-[15px] focus:outline-none focus:border-[#672be0]"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        className="bg-[#672be0] text-white rounded-lg py-3 font-bold hover:opacity-90"
        onClick={handleSave}
      >
        저장
      </button>
    </div>
  );
}