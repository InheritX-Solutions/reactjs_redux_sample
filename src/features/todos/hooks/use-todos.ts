import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import {
  createTodoThunk,
  deleteTodoThunk,
  fetchTodosThunk,
  setPage,
  setQuery,
  setStatusFilter,
  updateTodoThunk,
} from "@/features/todos/slice/todos-slice";
import {
  selectTodosError,
  selectPaginatedTodos,
  selectTodoFilters,
  selectTodosStatus,
  selectTotalPages,
} from "@/features/todos/slice/todos-selectors";
import type { Todo } from "@/features/todos/types/todo-types";

export function useTodos() {
  const dispatch = useAppDispatch();
  const todos = useAppSelector(selectPaginatedTodos);
  const filters = useAppSelector(selectTodoFilters);
  const status = useAppSelector(selectTodosStatus);
  const error = useAppSelector(selectTodosError);
  const totalPages = useAppSelector(selectTotalPages);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTodosThunk());
    }
  }, [dispatch, status]);

  return {
    todos,
    filters,
    status,
    error,
    totalPages,
    setQuery: (query: string) => dispatch(setQuery(query)),
    setStatus: (next: "all" | "completed" | "active") => dispatch(setStatusFilter(next)),
    setPage: (page: number) => dispatch(setPage(page)),
    createTodo: (payload: Pick<Todo, "title" | "priority" | "dueDate">) =>
      dispatch(createTodoThunk(payload)),
    updateTodo: (todo: Todo) => dispatch(updateTodoThunk(todo)),
    deleteTodo: (todoId: string) => dispatch(deleteTodoThunk(todoId)),
  };
}
