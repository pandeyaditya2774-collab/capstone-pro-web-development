import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getComplaintsAPI,
  getComplaintByIdAPI,
  addComplaintAPI,
  updateComplaintAPI,
  deleteComplaintAPI,
} from "./complaintsAPI";

export const fetchComplaints = createAsyncThunk(
  "complaints/fetchComplaints",
  async () => {
    return await getComplaintsAPI();
  }
);

export const fetchComplaintById = createAsyncThunk(
  "complaints/fetchComplaintById",
  async (id) => {
    return await getComplaintByIdAPI(id);
  }
);

export const addComplaint = createAsyncThunk(
  "complaints/addComplaint",
  async (data) => {
    return await addComplaintAPI(data);
  }
);

export const updateComplaint = createAsyncThunk(
  "complaints/updateComplaint",
  async ({ id, data }) => {
    return await updateComplaintAPI(id, data);
  }
);

export const deleteComplaint = createAsyncThunk(
  "complaints/deleteComplaint",
  async (id) => {
    return await deleteComplaintAPI(id);
  }
);

const complaintsSlice = createSlice({
  name: "complaints",
  initialState: {
    complaints: [],
    selectedComplaint: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchComplaints.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints = action.payload;
      })
      .addCase(fetchComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchComplaintById.fulfilled, (state, action) => {
        state.selectedComplaint = action.payload;
      })
      .addCase(addComplaint.fulfilled, (state, action) => {
        state.complaints.push(action.payload);
      })
      .addCase(updateComplaint.fulfilled, (state, action) => {
        state.complaints = state.complaints.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
        state.selectedComplaint = action.payload;
      })
      .addCase(deleteComplaint.fulfilled, (state, action) => {
        state.complaints = state.complaints.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export default complaintsSlice.reducer;