import React, { useState } from "react";

const BillForm = ({ onFetch }) => {
  const [canNumber, setCanNumber] = useState("");
  const [mobile, setMobile] = useState("");

  const handleFetch = () => {
  if (!/^\d{10}$/.test(mobile)) {
    alert("Mobile number must be 10 digits.");
    return;
  }

  const mockData = {
    name: "Ravi Kumar",
    amount: 320,
    dueDate: "30-07-2025",
    canNumber,
    mobile, 
  };

  onFetch(mockData);
};

  

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">Pay Bill</h2>

      <label className="block mb-2 text-sm font-medium">CAN Number:</label>
      <input
        type="text"
        placeholder="Enter CAN Number"
        value={canNumber}
        onChange={(e) => setCanNumber(e.target.value)}
        className="w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block mb-2 text-sm font-medium">Mobile Number:</label>
      <input
        type="text"
        placeholder="Enter Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        className="w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={handleFetch}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
      >
        Fetch Bill
      </button>
    </div>
  );
};

export default BillForm;
