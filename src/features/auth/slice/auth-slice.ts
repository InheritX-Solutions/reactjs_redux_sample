import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { tokenStorage } from "@/services/storage/token-storage";
import { loginRequest } from "@/features/auth/services/auth-service";
import type { AuthState, LoginPayload } from "@/features/auth/types/auth-types";

const initialState: AuthState = {
  token: tokenStorage.get(),
  user: null,
  status: "idle",
  error: null,
};

export const loginThunk = createAsyncThunk("auth/login", async (payload: LoginPayload) => {
  const data = await loginRequest(payload);
  tokenStorage.set(data.token);
  return data;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      tokenStorage.clear();
      state.token = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
