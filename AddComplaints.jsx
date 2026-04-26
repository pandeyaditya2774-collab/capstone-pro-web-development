import { useState } from "react";
import { useDispatch } from "react-redux";
import { addComplaint } from "../features/complaints/complaintsSlice";
import { useNavigate } from "react-router-dom";

function AddComplaint() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "Electricity",
    area: "",
    priority: "Low",
    status: "Pending",
    description: "",
    citizen: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.area ||
      !formData.description ||
      !formData.citizen
    ) {
      alert("Please fill all required fields.");
      return;
    }

    await dispatch(addComplaint(formData));
    navigate("/complaints");
  };

  return (
    <div className="max-w-3xl mx-auto bg-[var(--card)] p-6 rounded-2xl border border-slate-700">
      <h1 className="text-3xl font-bold mb-6">Add New Complaint</h1>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <input
          type="text"
          name="title"
          placeholder="Complaint title"
          value={formData.title}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        />

        <input
          type="text"
          name="citizen"
          placeholder="Citizen name"
          value={formData.citizen}
          onChange={handleChange}
          className="p-3 rounded-lg border"
        />

        <input
          type="text"
          name="area"
          placeholder="Area"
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

        <textarea
          name="description"
          placeholder="Describe the issue"
          value={formData.description}
          onChange={handleChange}
          rows="5"
          className="p-3 rounded-lg border"
        ></textarea>

        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-cyan-500 text-white font-semibold"
        >
          Submit Complaint
        </button>
      </form>
    </div>
  );
}

export default AddComplaint;