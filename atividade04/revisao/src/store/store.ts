import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import habitReducer from "./habitSlice";

export const store = configureStore({
  reducer: {
    users: userReducer,
    habits: habitReducer,
  },
});