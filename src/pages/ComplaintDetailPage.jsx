import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ComplaintDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    const found = stored.find(c => String(c.id) === String(id));
    if (found) {
      setComplaint(found);
      setNote(found.adminNote || '');
      setStatus(found.status);
    }
  }, [id]);

  const handleSave = () => {
    if (!complaint) return;

    const updatedComplaint = { ...complaint, status, adminNote: note };

    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    const updatedList = stored.map(c =>
      String(c.id) === String(id) ? updatedComplaint : c
    );
    localStorage.setItem("complaints", JSON.stringify(updatedList));
    navigate("/admin");
  };

  if (!complaint) return <p className="p-4 text-red-600">Complaint not found.</p>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Complaint Details</h2>
      <p><strong>Name:</strong> {complaint.name}</p>
      <p><strong>Mobile:</strong> {complaint.mobile}</p>
      <p><strong>Type:</strong> {complaint.type}</p>
      <p><strong>Description:</strong> {complaint.description}</p>
      <p><strong>Date:</strong> {complaint.date}</p>

      <div className="mt-4">
        <label className="block font-semibold mb-1">Status:</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 w-full mb-4"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <label className="block font-semibold mb-1">Admin Note:</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className="border p-2 w-full mb-4"
        />

        <button
          onClick={handleSave}
          className="bg-green-600 text-white px-4 py-2 rounded mr-2"
        >
          Save
        </button>
        <button
          onClick={() => navigate('/admin')}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ComplaintDetailPage;
