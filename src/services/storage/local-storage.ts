import type { AuthState } from "@/features/auth/types/auth-types";
import type { TodosState } from "@/features/todos/types/todo-types";

const APP_STATE_KEY = "enterprise_todo_state";

export interface PersistedState {
  auth: AuthState;
  todos: TodosState;
}

export function loadState(): Partial<PersistedState> | undefined {
  try {
    const raw = localStorage.getItem(APP_STATE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return undefined;
  }
}

export function saveState(state: PersistedState) {
  try {
    localStorage.setItem(APP_STATE_KEY, JSON.stringify(state));
  } catch {
    // noop
  }
}
