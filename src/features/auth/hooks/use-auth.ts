import { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { loginThunk, logout } from "@/features/auth/slice/auth-slice";
import {
  selectAuthError,
  selectAuthStatus,
  selectCurrentUser,
  selectIsAuthenticated,
} from "@/features/auth/slice/auth-selectors";
import type { LoginPayload } from "@/features/auth/types/auth-types";

export function useAuth() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const error = useAppSelector(selectAuthError);
  const user = useAppSelector(selectCurrentUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return useMemo(
    () => ({
      userName: user?.username ?? "Guest",
      isAuthenticated,
      status,
      error,
      login: (payload: LoginPayload) => dispatch(loginThunk(payload)),
      logout: () => dispatch(logout()),
    }),
    [dispatch, error, isAuthenticated, status, user?.username],
  );
}
