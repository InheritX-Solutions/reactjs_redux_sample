import type { Todo } from "@/features/todos/types/todo-types";

const TODOS_KEY = "enterprise_todo_items";

const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

function readTodos(): Todo[] {
  const raw = localStorage.getItem(TODOS_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Todo[];
}

function writeTodos(items: Todo[]) {
  localStorage.setItem(TODOS_KEY, JSON.stringify(items));
}

export const todoService = {
  async list(): Promise<Todo[]> {
    await wait();
    return readTodos();
  },
  async create(payload: Pick<Todo, "title" | "priority" | "dueDate">): Promise<Todo> {
    await wait();
    const items = readTodos();
    const todo: Todo = {
      id: crypto.randomUUID(),
      title: payload.title,
      priority: payload.priority,
      dueDate: payload.dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    const next = [todo, ...items];
    writeTodos(next);
    return todo;
  },
  async update(payload: Todo): Promise<Todo> {
    await wait();
    const next = readTodos().map((item) => (item.id === payload.id ? payload : item));
    writeTodos(next);
    return payload;
  },
  async remove(todoId: string): Promise<string> {
    await wait();
    const next = readTodos().filter((item) => item.id !== todoId);
    writeTodos(next);
    return todoId;
  },
};
