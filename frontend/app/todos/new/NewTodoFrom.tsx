"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewTodoForm() {
  const [title, setTitle] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    if (!title.trim()) return;
    await fetch("http://localhost:8000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, completed: false, date: new Date().toISOString() }),
    });
    router.push("/todos");
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        className="p-3 border border-[#ddd] rounded-xl text-[15px] focus:outline-none focus:border-[#672be0]"
        placeholder="할 일을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        className="bg-[#672be0] text-white rounded-lg py-3 font-bold hover:opacity-90"
        onClick={handleSubmit}
      >
        추가
      </button>
    </div>
  );
}