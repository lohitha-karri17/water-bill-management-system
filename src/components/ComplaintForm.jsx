import React, { useState } from "react";
import { getNextComplaintId } from "../utils/getNextComplaintId"; // adjust path if needed

const ComplaintForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
    type: "Water Supply",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!/^\d{10}$/.test(form.mobile)) {
      alert("Mobile number must be 10 digits.");
      return;
    }

    const complaint = {
      id: getNextComplaintId(), // ← custom ID like C101
      ...form,
      status: "Pending",
      date: new Date().toISOString().split("T")[0],
    };

    onSubmit(complaint);

    // Optional: Reset form after submission
    setForm({
      name: "",
      mobile: "",
      address: "",
      type: "Water Supply",
      description: "",
    });
  };

  return (
    <div className="p-8 max-w-md mx-auto min-h-[500px] bg-white rounded shadow-md">
      <h2 className="text-xl font-bold mb-4 text-center w-full">Register a Complaint</h2>
      {["name", "mobile", "address", "description"].map((field) => (
        <input
          key={field}
          name={field}
          value={form[field]}
          onChange={handleChange}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          className="border p-2 mb-2 w-full"
        />
      ))}
      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        className="border p-2 mb-2 w-full"
      >
        <option>Water Supply</option>
        <option>Sewerage Block</option>
        <option>Leakage</option>
      </select>
      <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 mt-4 rounded hover:bg-blue-700 transition block mx-auto">
        Submit Complaint
      </button>
    </div>
  );
};

export default ComplaintForm;
