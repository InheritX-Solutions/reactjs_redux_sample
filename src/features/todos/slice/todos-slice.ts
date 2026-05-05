import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { todoService } from "@/features/todos/services/todo-service";
import type { Todo, TodosState } from "@/features/todos/types/todo-types";

const initialState: TodosState = {
  items: [],
  filters: { query: "", status: "all", page: 1, pageSize: 5 },
  status: "idle",
  error: null,
};

export const fetchTodosThunk = createAsyncThunk("todos/fetch", async () => {
  return todoService.list();
});

export const createTodoThunk = createAsyncThunk(
  "todos/create",
  async (payload: Pick<Todo, "title" | "priority" | "dueDate">) => {
    return todoService.create(payload);
  },
);

export const updateTodoThunk = createAsyncThunk("todos/update", async (payload: Todo) => {
  return todoService.update(payload);
});

export const deleteTodoThunk = createAsyncThunk("todos/delete", async (todoId: string) => {
  return todoService.remove(todoId);
});

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.filters.query = action.payload;
      state.filters.page = 1;
    },
    setStatusFilter(state, action: PayloadAction<TodosState["filters"]["status"]>) {
      state.filters.status = action.payload;
      state.filters.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodosThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTodosThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(createTodoThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateTodoThunk.fulfilled, (state, action) => {
        state.items = state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        );
      })
      .addCase(deleteTodoThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(fetchTodosThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load todos";
      })
      .addCase(createTodoThunk.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to create todo";
      })
      .addCase(updateTodoThunk.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to update todo";
      })
      .addCase(deleteTodoThunk.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to delete todo";
      });
  },
});

export const { setPage, setQuery, setStatusFilter } = todosSlice.actions;
export default todosSlice.reducer;
