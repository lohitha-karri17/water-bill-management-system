import React from 'react';
import { useNavigate } from 'react-router-dom';
import StatusTag from './StatusTag';

const ComplaintCard = ({ complaint, isAdmin }) => {
  const navigate = useNavigate();
  return (
    <div className="border rounded p-4 shadow flex justify-between items-center">
      <div>
        <p><strong>{complaint.type}</strong></p>
        <p>{complaint.date}</p>
        <StatusTag status={complaint.status} />
      </div>
      {isAdmin && (
        <button
          onClick={() => navigate(`/admin/complaint/${complaint.id}`)} // ✅ fixed route
          className="text-blue-500 underline"
        >
          View
        </button>
      )}
    </div>
  );
};

export default ComplaintCard;
