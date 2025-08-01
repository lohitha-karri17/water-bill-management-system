import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const location = useLocation(); // this will change on every navigation

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    setComplaints(stored);
  }, [location]); // <- refresh list every time URL/location changes

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      {complaints.length === 0 ? (
        <p className="text-red-600">No complaints available.</p>
      ) : (
        <table className="w-full border text-center">
          <thead className="bg-blue-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Type</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((comp) => (
              <tr key={comp.id}>
                <td className="border p-2">{comp.id}</td>
                <td className="border p-2">{comp.name}</td>
                <td className="border p-2">{comp.type}</td>
               <td className="border p-2">
  <span className={`
    text-white px-2 py-1 rounded
    ${comp.status === 'Pending' ? 'bg-red-500' :
      comp.status === 'In Progress' ? 'bg-yellow-500' :
      comp.status === 'Resolved' ? 'bg-green-500' :
      'bg-gray-300'}
  `}>
    {comp.status}
  </span>
</td>

                <td className="border p-2">
                  <Link
                    to={`/admin/complaint/${comp.id}`}
                    className="text-blue-600 underline"
                  >
                    View / Update
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
