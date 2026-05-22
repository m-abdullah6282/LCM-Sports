import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("lcmCurrentUser")
  ? JSON.parse(localStorage.getItem("lcmCurrentUser"))
  : null;

const initialState = {
  user: savedUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("lcmCurrentUser", JSON.stringify(action.payload));
    },

    logout: (state) => {
      state.user = null;
      localStorage.removeItem("lcmCurrentUser");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;