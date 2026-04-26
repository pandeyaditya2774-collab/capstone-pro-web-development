import { configureStore } from "@reduxjs/toolkit";
import complaintsReducer from "../../../src/features/complaints/complaintsSlice";
import dashboardReducer from "../../../src/features/dashboard/dashboardSlice";

export const store = configureStore({
  reducer: {
    complaints: complaintsReducer,
    dashboard: dashboardReducer,
  },
});