import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Assets/Styles/Userlogin.css';
import Userprofile from './Userprofile';

function Userlogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    const matchedUser = users.find(
      (user) => user.username === username && user.password === password
    );

    if (matchedUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));
      setLoggedInUser(matchedUser);
      navigate('/User-homepage');
    } else {
      alert('Invalid username or password.');
    }
  };

  return (
    <>
      {!loggedInUser ? (
  <div className="login-box">
    <h2>User Login</h2>
    <form onSubmit={handleLogin}>
      <label>Username</label>
      <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />

      <label>Password</label>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

      <div className="forgot-password-link">
        <a href="/User-forgetpassword">Forget password?</a>
      </div>
      <br/>

      <button type="submit">Login</button>

      <p className="register-link">
        Not a member Yet? <a href="/User-registration">Register</a>
      </p>
    </form>
  </div>

      ) : (
        <Userprofile user={loggedInUser} />
      )}
    </>
  );
}

export default Userlogin;
