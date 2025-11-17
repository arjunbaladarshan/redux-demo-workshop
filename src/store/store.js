import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "../slices/studentSlice";
import { studentApi } from "../apis/studentApi";

export const store = configureStore({
  reducer: {
    studentReducer,
    [studentApi.reducerPath]: studentApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(studentApi.middleware),
});
