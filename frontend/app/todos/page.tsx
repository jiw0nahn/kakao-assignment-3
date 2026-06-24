import TodoClientPage from "./TodoClientPage";
import { getTodos } from "@/app/actions";

export default async function TodosPage() {
  const todos = await getTodos();
  return <TodoClientPage initialTodos={todos} />;
}