import React from "react";

const ComplaintList = ({ complaints }) => {
  return (
    <table className="w-full table-auto border border-black">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-black px-4 py-2">ID</th>
          <th className="border border-black px-4 py-2">Type</th>
          <th className="border border-black px-4 py-2">Description</th>
          <th className="border border-black px-4 py-2">Status</th>
          <th className="border border-black px-4 py-2">Date</th>
        </tr>
      </thead>
      <tbody>
        {complaints.map((c) => (
          <tr key={c.id} className="text-center">
            <td className="border border-black px-4 py-2">{c.id}</td>
            <td className="border border-black px-4 py-2">{c.type}</td>
            <td className="border border-black px-4 py-2">{c.description}</td>
            <td className="border border-black px-4 py-2">
              <span className="bg-yellow-200 px-2 py-1 rounded inline-block w-full">
                {c.status}
              </span>
            </td>
            <td className="border border-black px-4 py-2">{c.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ComplaintList;
