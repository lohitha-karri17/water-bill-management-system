import React from "react";
import { useLocation } from "react-router-dom";

const Confirmation = () => {
  const { state } = useLocation();

  const canNumber = state?.canNumber || "N/A";
  const mobile = state?.mobile || "N/A";
  const amount = state?.amount || "N/A";

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-10 text-center">
      <h2 className="text-green-600 text-2xl font-semibold mb-4">Payment Successful</h2>

      <div className="bg-gray-50 p-4 rounded border border-gray-200 text-left">
        <h1 className="text-lg font-bold underline mb-4">Mock Receipt</h1>
        <p className="mb-2"><strong>Receipt No:</strong> 123455</p>
        <p className="mb-2"><strong>CAN No:</strong> {canNumber}</p>
        <p className="mb-2"><strong>Mobile:</strong> {mobile}</p>
        <p><strong>Amount Paid:</strong> ₹{amount}</p>
      </div>
    </div>
  );
};

export default Confirmation;
