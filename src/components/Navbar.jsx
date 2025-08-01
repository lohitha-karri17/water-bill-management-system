import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 

const Navbar = () => {
  const navigate = useNavigate();
  const { isAdmin, logout } = useAuth(); 

  const handleLogout = () => {
    logout(); 
    navigate("/login");
  };

  return (
    <nav className="bg-blue-800 text-white px-4 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center">
      <h3 className="text-lg font-semibold mb-2 sm:mb-0">Hyderabad Water Board</h3>

      <ul className="flex flex-col sm:flex-row gap-3 sm:gap-6 items-start sm:items-center">
        <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
        <li><Link to="/pay" className="hover:text-gray-300">Pay Bill</Link></li>
        <li><Link to="/complaint" className="hover:text-gray-300">Register Complaint</Link></li>
        <li><Link to="/my-complaints" className="hover:text-gray-300">My Complaints</Link></li>

        {!isAdmin ? (
          <li><Link to="/login" className="hover:text-gray-300">Admin Login</Link></li>
        ) : (
          <li>
            <button
              onClick={handleLogout}
              className="text-red-300 hover:text-red-500"
            >
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
