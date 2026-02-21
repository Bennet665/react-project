import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Assets/Styles/Adminmanageusers.css';

function Adminmanageusers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      alert('Access denied. Please log in as admin.');
      navigate('/admin-login');
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    setUsers(registeredUsers);
  }, [navigate]);

  const handleDelete = (userId) => {
    const updatedUsers = users.filter(user => user.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
  };

  const handleViewProfile = (userId) => {
    const user = users.find(user => user.id === userId);
    setSelectedUser(user);
  };

  const closeModal = () => {
    setSelectedUser(null);
  };

  return (
    <div className="admin-users-container">
      <div className="header">
        <h2>Manage Users</h2>
      </div>
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map(({ id, name, email }) => (
              <tr key={id}>
                <td>{id}</td>
                <td>{name}</td>
                <td>{email}</td>
                <td>
                  <button className="view-btn" onClick={() => handleViewProfile(id)}>View Profile</button>
                  <button className="delete-btn" onClick={() => handleDelete(id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-users">No users found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>User Profile</h3>
            <p><strong>ID:</strong> {selectedUser.id}</p>
            <p><strong>Name:</strong> {selectedUser.name}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            {selectedUser.phone && <p><strong>Phone:</strong> {selectedUser.phone}</p>}
            {selectedUser.dob && <p><strong>DOB:</strong> {selectedUser.dob}</p>}
            {selectedUser.profilepicture && <p><strong>Profile Pic:</strong> {selectedUser.profilepicture}</p>}
            <button className="close-modal-btn" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Adminmanageusers;
