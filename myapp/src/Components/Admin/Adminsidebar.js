import React from 'react'
import { Link} from 'react-router-dom';
import '../Assets/Styles/Adminsidebar.css'
import Adminlogout from './Adminlogout';

function Adminsidebar() {
  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2 className="sidebar-title">🛠️ Admin Panel</h2>
        <Link to="/admin-dashboard"><button className="sidebar-btn">📊 Dashboard</button></Link>
        <Link to="/admin-manageusers"><button className="sidebar-btn">📝 Manage Users</button></Link>
        <Link to="/admin-manageposts"><button className="sidebar-btn">👥 Manage Posts</button></Link>
        <Adminlogout/>
      </div>
      </div>
  )
}

export default Adminsidebar