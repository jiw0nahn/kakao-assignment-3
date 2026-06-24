import EditTodoForm from "./EditTodoForm";

async function getTodo(id: string) {
  const res = await fetch(`http://localhost:8000/todos/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Todo not found");
  return res.json();
}

export default async function EditTodoPage({ params }: { params: { todoId: string } }) {
  const todo = await getTodo(params.todoId);
  return (
    <div className="min-h-screen bg-purple-50 flex justify-center items-center">
      <div className="bg-white rounded-2xl py-10 px-15 shadow-2xl w-full max-w-md">
        <h1 className="mb-5 text-[#672be0] text-3xl font-extrabold">할 일 수정</h1>
        <EditTodoForm todo={todo} />
      </div>
    </div>
  );
}