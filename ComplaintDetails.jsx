import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchComplaintById,
  updateComplaint,
  deleteComplaint,
} from "../features/complaints/complaintsSlice";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";

function ComplaintDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedComplaint, loading } = useSelector((state) => state.complaints);
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    dispatch(fetchComplaintById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedComplaint) {
      setFormData(selectedComplaint);
    }
  }, [selectedComplaint]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await dispatch(updateComplaint({ id, data: formData }));
    navigate("/complaints");
  };

  const handleDelete = async () => {
    await dispatch(deleteComplaint(id));
    navigate("/complaints");
  };

  if (loading || !formData) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto bg-[var(--card)] p-6 rounded-2xl border border-slate-700">
      <h1 className="text-3xl font-bold mb-6">Complaint Details</h1>

      <form onSubmit={handleUpdate} className="grid gap-4">
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        />

        <input
          type="text"
          name="citizen"
          value={formData.citizen}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        />

        <input
          type="text"
          name="area"
          value={formData.area}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        >
          <option>Electricity</option>
          <option>Sanitation</option>
          <option>Water Supply</option>
          <option>Traffic</option>
          <option>Roads</option>
        </select>

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <textarea
          name="description"
          rows="5"
          value={formData.description}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        ></textarea>

        <div className="flex gap-4">
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-cyan-500 text-white font-semibold"
          >
            Update
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="px-5 py-3 rounded-xl bg-red-500 text-white font-semibold"
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  );
}

export default ComplaintDetails;