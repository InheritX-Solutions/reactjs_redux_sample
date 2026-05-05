export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate?: string;
  createdAt: string;
}

export interface TodoFilters {
  query: string;
  status: "all" | "completed" | "active";
  page: number;
  pageSize: number;
}

export interface TodosState {
  items: Todo[];
  filters: TodoFilters;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}
