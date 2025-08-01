// src/utils/getNextComplaintId.js
export function getNextComplaintId() {
  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];

  if (complaints.length === 0) {
    localStorage.setItem("lastComplaintId", 100); // Reset to 100 (will return C101)
  }

  let lastId = localStorage.getItem("lastComplaintId");
  let nextId = lastId ? parseInt(lastId) + 1 : 101;

  localStorage.setItem("lastComplaintId", nextId);
  return `C${nextId}`;
}
