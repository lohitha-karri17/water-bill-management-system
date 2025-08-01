import React, { useState } from "react";
import ComplaintForm from "../components/ComplaintForm";
import { addComplaint } from "../utils/storage";

const ComplaintPage = () => {
  const [success, setSuccess] = useState(null);

  const handleSubmit = (complaint) => {
    addComplaint(complaint);
    setSuccess(complaint.id);
  };

  return (
    <div className="p-4">
      {success ? (
        <div className="text-green-600 text-center text-4xl">
          <h2>Complaint Registered Successfully</h2>
          <p>Complaint ID: {success}</p>
        </div>
      ) : (
        <ComplaintForm onSubmit={handleSubmit} />
      )}
    </div>
  );
};

export default ComplaintPage;
