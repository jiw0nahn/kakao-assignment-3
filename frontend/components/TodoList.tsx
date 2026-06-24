import TodoItem from "./TodoItem";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  date: string;
}

interface Props {
  todos: Todo[];
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, newTitle: string) => void;
}

export default function TodoList({ todos, onDelete, onToggle, onEdit }: Props) {
  if (todos.length === 0) {
    return <div className="text-center text-gray-300 py-15">할 일이 없습니다.</div>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}