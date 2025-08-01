import React, { useState, useEffect } from "react";
import { getComplaints } from "../utils/storage";
import ComplaintList from "../components/ComplaintList";
import FilterDropdown from "../components/FilterDropdown";

const MyComplaints = () => {
  const [filter, setFilter] = useState("All");
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const data = getComplaints();
    setComplaints(data);
  }, []);

  const filtered = complaints.filter((c) =>
    filter === "All" ? true : c.status === filter
  );

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">My Complaints</h2>
      <FilterDropdown value={filter} onChange={setFilter} />
      <ComplaintList complaints={filtered} />
    </div>
  );
};

export default MyComplaints;
