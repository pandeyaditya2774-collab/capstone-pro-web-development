import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getWeatherDataAPI } from "./dashboardAPI";

export const fetchWeatherData = createAsyncThunk(
  "dashboard/fetchWeatherData",
  async () => {
    return await getWeatherDataAPI();
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    weather: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.loading = false;
        state.weather = action.payload;
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default dashboardSlice.reducer;