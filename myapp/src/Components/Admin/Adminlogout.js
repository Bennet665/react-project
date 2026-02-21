import React from 'react';
import { useNavigate } from 'react-router-dom';

function Adminlogout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin-login', { replace: true });
  };

  return (
    <button className="sidebar-btn logout-btn" onClick={handleLogout}>
      🚪 Logout
    </button>
  );
}

export default Adminlogout;
