import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import authReducer from "@/features/auth/slice/auth-slice";
import todosReducer from "@/features/todos/slice/todos-slice";
import { saveState, loadState } from "@/services/storage/local-storage";

const preloadedState = loadState();
const rootReducer = combineReducers({
  auth: authReducer,
  todos: todosReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  ...(preloadedState ? { preloadedState } : {}),
});

store.subscribe(() => {
  saveState({
    auth: store.getState().auth,
    todos: store.getState().todos,
  });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
