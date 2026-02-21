import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Assets/Styles/Usernavbar.css';

function Usernavbar() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editableUser, setEditableUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('loggedInUser'));
    if (userData) {
      setLoggedInUser(userData);
      setEditableUser(userData);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setLoggedInUser(null);
    navigate('/User-login');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditableUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    localStorage.setItem('loggedInUser', JSON.stringify(editableUser));
    setLoggedInUser(editableUser);
    setEditMode(false);
    alert('Profile updated successfully!');
  };

  const handleDeleteProfile = () => {
    if (window.confirm('Are you sure you want to delete your account?')) {
      localStorage.removeItem('loggedInUser');
      setLoggedInUser(null);
      navigate('/User-login');
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="/user-homepage">
            <h1>Tech Blog</h1>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-center">
              <li className="nav-item">
                <a className="nav-link active" href="/user-homepage">Home</a>
              </li>
              {loggedInUser && (
                <>
                  <li className="nav-item">
                    <a className="nav-link active" href="/User-addposts">Add New Posts</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link active" href="/User-allposts">All Posts</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link active" href="/User-mypost">My Posts</a>
                  </li>
                </>
              )}
            </ul>

            <div className="d-flex align-items-center">
              {loggedInUser && (
                <div className="search-wrapper position-relative me-3">
                  <input className="form-control search-input" type="search" placeholder="Search posts" />
                  <button type="submit" className="search-btn">
                    <img
                      src={require('../Assets/Images/OIP.jpg')}
                      alt="Search"
                      className="search-icon"
                    />
                  </button>
                </div>
              )}

              {loggedInUser ? (
                <>
                  <button
                    className="btn btn-outline-info me-3"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#profileOffcanvas"
                    aria-controls="profileOffcanvas"
                  >
                    {loggedInUser.username}
                  </button>
                  <button className="btn btn-danger" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/User-login">
                  <button className="btn btn-primary">Login</button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Offcanvas Sidebar */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="profileOffcanvas"
        aria-labelledby="profileOffcanvasLabel"
      >
        <div className="offcanvas-header">
          <h5 id="profileOffcanvasLabel">User Profile</h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          {loggedInUser && (
            <>
              {editMode ? (
                <>
                  <input
                    type="text"
                    name="fullname"
                    value={editableUser.fullname}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    className="form-control my-2"
                  />
                  <input
                    type="email"
                    name="email"
                    value={editableUser.email}
                    onChange={handleInputChange}
                    placeholder="Email"
                    className="form-control my-2"
                  />
                  <input
                    type="text"
                    name="username"
                    value={editableUser.username}
                    onChange={handleInputChange}
                    placeholder="Username"
                    className="form-control my-2"
                  />
                  <input
                    type="text"
                    name="phone"
                    value={editableUser.phone}
                    onChange={handleInputChange}
                    placeholder="Phone"
                    className="form-control my-2"
                  />
                  <input
                    type="date"
                    name="dob"
                    value={editableUser.dob}
                    onChange={handleInputChange}
                    className="form-control my-2"
                  />
                </>
              ) : (
                <>
                  <p><strong>Full Name:</strong> {loggedInUser.fullname}</p>
                  <p><strong>Email:</strong> {loggedInUser.email}</p>
                  <p><strong>Username:</strong> {loggedInUser.username}</p>
                  <p><strong>Phone:</strong> {loggedInUser.phone}</p>
                  <p><strong>DOB:</strong> {loggedInUser.dob}</p>
                </>
              )}

              {loggedInUser.profilepicture && (
                <img
                  src={loggedInUser.profilepicture}
                  alt="Profile"
                  className="img-fluid rounded mt-3"
                  style={{ maxHeight: '150px' }}
                />
              )}

              <div className="mt-4 d-flex flex-column gap-2">
                {editMode ? (
                  <>
                    <button className="btn btn-success" onClick={handleSaveChanges}>Save</button>
                    <button className="btn btn-secondary" onClick={() => setEditMode(false)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="btn btn-warning" onClick={() => setEditMode(true)}>Edit</button>
                    <button className="btn btn-danger" onClick={handleDeleteProfile}>Delete</button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Usernavbar;
