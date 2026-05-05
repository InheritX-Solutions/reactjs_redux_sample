import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import type { Todo } from "@/features/todos/types/todo-types";

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: Todo) => void;
}

export function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (!todos.length) {
    return <EmptyState title="No todos found" description="Create one or adjust your filters." />;
  }

  return (
    <div style={{ display: "grid", gap: 10 }}>
      {todos.map((todo) => (
        <article
          key={todo.id}
          style={{
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            gap: 12,
            alignItems: "center",
            border: "1px solid #e2e8f0",
            borderRadius: 10,
            padding: "0.75rem",
            background: "#fff",
          }}
        >
          <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo)} />
          <div>
            <p
              style={{
                margin: 0,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#64748b" : "#0f172a",
              }}
            >
              {todo.title}
            </p>
            <small style={{ color: "#64748b" }}>
              Priority: {todo.priority} {todo.dueDate ? `| Due: ${todo.dueDate}` : ""}
            </small>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" onClick={() => onEdit(todo)}>
              Edit
            </Button>
            <Button variant="danger" onClick={() => onDelete(todo.id)}>
              Delete
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
