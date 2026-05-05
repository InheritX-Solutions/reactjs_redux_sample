import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader } from "@/components/ui/loader";
import { Modal } from "@/components/ui/modal";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { TodoForm } from "@/features/todos/components/todo-form";
import { TodoList } from "@/features/todos/components/todo-list";
import { useTodos } from "@/features/todos/hooks/use-todos";
import type { Todo } from "@/features/todos/types/todo-types";

export default function TodosPage() {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const {
    todos,
    status,
    error,
    filters,
    totalPages,
    setQuery,
    setStatus,
    setPage,
    createTodo,
    updateTodo,
    deleteTodo,
  } = useTodos();

  return (
    <Card>
      <h2 style={{ marginTop: 0 }}>Your Todos</h2>
      <TodoForm onSubmit={createTodo} />

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10, marginBottom: "1rem" }}
      >
        <Input
          value={filters.query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search todos..."
        />
        <select
          value={filters.status}
          onChange={(event) => setStatus(event.target.value as "all" | "completed" | "active")}
          style={{ border: "1px solid #cbd5e1", borderRadius: 10, padding: "0.65rem 0.75rem" }}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {status === "loading" ? (
        <Loader />
      ) : error ? (
        <ErrorState title="Unable to load todos" description={error} />
      ) : (
        <TodoList
          todos={todos}
          onDelete={deleteTodo}
          onToggle={(todo) => updateTodo({ ...todo, completed: !todo.completed })}
          onEdit={setEditingTodo}
        />
      )}

      <Pagination currentPage={filters.page} totalPages={totalPages} onPageChange={setPage} />

      <Modal title="Edit Todo" open={Boolean(editingTodo)} onClose={() => setEditingTodo(null)}>
        {editingTodo ? (
          <form
            style={{ display: "grid", gap: 10 }}
            onSubmit={(event) => {
              event.preventDefault();
              updateTodo(editingTodo);
              setEditingTodo(null);
            }}
          >
            <Input
              value={editingTodo.title}
              onChange={(event) => setEditingTodo({ ...editingTodo, title: event.target.value })}
            />
            <Input
              type="date"
              value={editingTodo.dueDate}
              onChange={(event) => setEditingTodo({ ...editingTodo, dueDate: event.target.value })}
            />
            <select
              value={editingTodo.priority}
              onChange={(event) =>
                setEditingTodo({ ...editingTodo, priority: event.target.value as Todo["priority"] })
              }
              style={{ border: "1px solid #cbd5e1", borderRadius: 10, padding: "0.65rem 0.75rem" }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        ) : null}
      </Modal>
    </Card>
  );
}
