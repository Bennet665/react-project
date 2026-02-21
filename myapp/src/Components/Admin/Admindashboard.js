import React, { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import "../Assets/Styles/Admindashboard.css";

function Admindashboard({ totalUsers=3, totalPosts=5, pendingPosts=0 }) {
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/admin-login', { replace: true });
    }
  }, [navigate]);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <p>👥 Total Users: <b>{totalUsers}</b></p>
        </div>

        <div className="dashboard-card">
          <p>📝 Total Posts: <b>{totalPosts}</b></p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate('/Admin-pendingposts')}
        >
          <p>⏳ Pending Posts: <b>{pendingPosts}</b></p>
        </div>
      </div>
    </div>
  );
}

export default Admindashboard;
