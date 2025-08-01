import React from "react";
import { useNavigate } from "react-router-dom";

const BillSummary = ({ bill }) => {
  const navigate = useNavigate();

  const handleProceed = () => {
    navigate("/confirmation", { state: bill });
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-bold mb-4 text-center">Bill Summary</h2>

      <p className="mb-2"><strong>Name:</strong> {bill.name}</p>
      <p className="mb-2"><strong>CAN Number:</strong> {bill.canNumber}</p>
      <p className="mb-2"><strong>Mobile:</strong> {bill.mobile}</p>
      <p className="mb-2"><strong>Amount:</strong> ₹{bill.amount}</p>
      <p className="mb-4"><strong>Due Date:</strong> {bill.dueDate}</p>

      <button
        onClick={handleProceed}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded"
      >
        Proceed to Pay
      </button>
    </div>
  );
};

export default BillSummary;
