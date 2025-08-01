// src/context/ComplaintContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

const ComplaintContext = createContext();

export const useComplaints = () => useContext(ComplaintContext);

export const ComplaintProvider = ({ children }) => {
  const [complaints, setComplaints] = useState([]);

  // Load once from localStorage on mount
  useEffect(() => {
    const storedComplaints = JSON.parse(localStorage.getItem("complaints")) || [];
    setComplaints(storedComplaints);
  }, []);

  // Save to localStorage on any change
  useEffect(() => {
    localStorage.setItem("complaints", JSON.stringify(complaints));
  }, [complaints]);

  const addComplaint = (newComplaint) => {
    setComplaints(prev => [...prev, newComplaint]);
  };

  const updateComplaintStatus = (id, newStatus, note = "") => {
    setComplaints(prev =>
      prev.map(c =>
        String(c.id) === String(id)
          ? { ...c, status: newStatus, adminNote: note }
          : c
      )
    );
  };

  return (
    <ComplaintContext.Provider value={{ complaints, addComplaint, updateComplaintStatus }}>
      {children}
    </ComplaintContext.Provider>
  );
};
