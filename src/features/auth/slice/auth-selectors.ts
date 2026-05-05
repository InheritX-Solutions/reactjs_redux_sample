import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";

const authState = (state: RootState) => state.auth;

export const selectAuthStatus = createSelector([authState], (auth) => auth.status);
export const selectAuthError = createSelector([authState], (auth) => auth.error);
export const selectCurrentUser = createSelector([authState], (auth) => auth.user);
export const selectIsAuthenticated = createSelector([authState], (auth) => Boolean(auth.token));
