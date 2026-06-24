import NewTodoForm from "./NewTodoFrom";

export default function NewTodoPage() {
  return (
    <div className="min-h-screen bg-purple-50 flex justify-center items-center">
      <div className="bg-white rounded-2xl py-10 px-15 shadow-2xl w-full max-w-md">
        <h1 className="mb-5 text-[#672be0] text-3xl font-extrabold">새 할 일</h1>
        <NewTodoForm />
      </div>
    </div>
  );
}