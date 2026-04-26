import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";

export const getComplaintsAPI = async () => {
  const res = await axios.get(API_BASE_URL);
  return res.data;
};

export const getComplaintByIdAPI = async (id) => {
  const res = await axios.get(`${API_BASE_URL}/${id}`);
  return res.data;
};

export const addComplaintAPI = async (data) => {
  const res = await axios.post(API_BASE_URL, data);
  return res.data;
};

export const updateComplaintAPI = async (id, data) => {
  const res = await axios.put(`${API_BASE_URL}/${id}`, data);
  return res.data;
};

export const deleteComplaintAPI = async (id) => {
  await axios.delete(`${API_BASE_URL}/${id}`);
  return id;
};