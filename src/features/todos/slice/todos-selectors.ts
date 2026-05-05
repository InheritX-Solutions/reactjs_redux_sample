import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";

const todoState = (state: RootState) => state.todos;

export const selectTodosStatus = createSelector([todoState], (todos) => todos.status);
export const selectTodosError = createSelector([todoState], (todos) => todos.error);
export const selectTodoFilters = createSelector([todoState], (todos) => todos.filters);

export const selectFilteredTodos = createSelector([todoState], (todos) => {
  const query = todos.filters.query.toLowerCase();
  return todos.items.filter((item) => {
    const matchesQuery = item.title.toLowerCase().includes(query);
    const matchesStatus =
      todos.filters.status === "all" ||
      (todos.filters.status === "completed" && item.completed) ||
      (todos.filters.status === "active" && !item.completed);
    return matchesQuery && matchesStatus;
  });
});

export const selectPaginatedTodos = createSelector(
  [selectFilteredTodos, selectTodoFilters],
  (items, filters) => {
    const start = (filters.page - 1) * filters.pageSize;
    const end = start + filters.pageSize;
    return items.slice(start, end);
  },
);

export const selectTotalPages = createSelector(
  [selectFilteredTodos, selectTodoFilters],
  (items, filters) => {
    return Math.max(1, Math.ceil(items.length / filters.pageSize));
  },
);
