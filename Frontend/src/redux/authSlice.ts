import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types";
import { STORAGE_KEYS } from "@/utils/constants";
import {
  getLocalStorageData,
  removeLocalStorageData,
  setLocalStorageData,
} from "@/utils/localStorageHelper";

interface AuthState {
  token: string | null;
  data: User | null;
  userId: string | null;
}

const initialState: AuthState = {
  token: getLocalStorageData<string>(STORAGE_KEYS.TOKEN),
  data: getLocalStorageData<User>(STORAGE_KEYS.USER),
  userId: getLocalStorageData<string>(STORAGE_KEYS.USER_ID),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Sets the full session at once (used after login/register).
    setCredentials(state, action: PayloadAction<{ token: string; user: User }>) {
      const { token, user } = action.payload;
      state.token = token;
      state.data = user;
      state.userId = user._id;
      setLocalStorageData(STORAGE_KEYS.TOKEN, token);
      setLocalStorageData(STORAGE_KEYS.USER, user);
      setLocalStorageData(STORAGE_KEYS.USER_ID, user._id);
    },

    // Refreshes just the user object (after profile / password updates).
    setUser(state, action: PayloadAction<User>) {
      state.data = action.payload;
      state.userId = action.payload._id;
      setLocalStorageData(STORAGE_KEYS.USER, action.payload);
      setLocalStorageData(STORAGE_KEYS.USER_ID, action.payload._id);
    },

    logOut(state) {
      state.token = null;
      state.data = null;
      state.userId = null;
      removeLocalStorageData(STORAGE_KEYS.TOKEN);
      removeLocalStorageData(STORAGE_KEYS.USER);
      removeLocalStorageData(STORAGE_KEYS.USER_ID);
    },
  },
});

export const { setCredentials, setUser, logOut } = authSlice.actions;
export default authSlice.reducer;
