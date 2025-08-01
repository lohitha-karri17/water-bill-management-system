// src/components/StatusTag.jsx
const StatusTag = ({ status }) => {
  const color = {
    Pending: 'bg-red-500',
    'In Progress': 'bg-blue-500',
    Resolved: 'bg-green-500',
  }[status] || 'bg-gray-300';

  return <span className={`text-white px-2 py-1 rounded ${color}`}>{status}</span>;
};

export default StatusTag;
