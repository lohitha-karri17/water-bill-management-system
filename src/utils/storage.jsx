// src/utils/storage.js
export const getComplaints = () => {
  const data = localStorage.getItem("complaints");
  return data ? JSON.parse(data) : [];
};

export const addComplaint = (complaint) => {
  const complaints = getComplaints();
  complaints.push(complaint);
  localStorage.setItem("complaints", JSON.stringify(complaints));
};
