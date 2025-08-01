import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PayBill from "./pages/PayBill";
import Confirmation from "./pages/Confirmation";
import ComplaintPage from "./pages/ComplaintPage";
import MyComplaints from "./pages/MyComplaints";
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ComplaintDetailPage from './pages/ComplaintDetailPage'; 
import { useAuth } from './context/AuthContext'; 

function App() {
  const { isAdmin } = useAuth(); 

  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <Navbar />
        <main className="flex-1 p-4 sm:px-6 md:px-8 lg:px-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pay" element={<PayBill />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/complaint" element={<ComplaintPage />} />
            <Route path="/my-complaints" element={<MyComplaints />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/admin"
              element={isAdmin ? <AdminDashboard /> : <Navigate to="/login" />}
            />
            <Route
              path="/admin/complaint/:id"
              element={isAdmin ? <ComplaintDetailPage /> : <Navigate to="/login" />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
