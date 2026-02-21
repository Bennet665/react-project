import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Assets/Styles/AdminLogin.css';

function Login() {
  const [userid, setUserid] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handlesubmit = (e) => {
    e.preventDefault();

    if (!userid || !password) {
      alert('Both fields are required');
      return;
    }

    if (userid === 'Bennet' && password === 'bennet123') {
      alert('Login successful');
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin-dashboard', { replace: true });
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="box">
      <form onSubmit={handlesubmit} className="login-form">
        <h1 className="form-title">Admin Login</h1>
        <label>
          <p>Username </p>
          <input type="text" placeholder="Enter Username" onChange={(e) => setUserid(e.target.value)} />
        </label>
        <br />
        <label>
          <p>Password </p>
          <input type="password" placeholder="Enter password" onChange={(e) => setPassword(e.target.value)} />
        </label>
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
