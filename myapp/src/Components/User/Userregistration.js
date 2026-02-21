import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Assets/Styles/Userregistration.css';

function Userregistration() {
  const [form, setForm] = useState({
    fullname: '',
    email: '',
    username: '',
    password: '',
    confirmpassword: '',
    profilepicture: null,
    phone: '',
    dob: '',
  });

  const navigate = useNavigate();

  const handlechange = (e) => {
    const { name, value, type, files } = e.target;
    setForm({
      ...form,
      [name]: type === 'file' ? files[0] : value,
    });
  };

  const handlesubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmpassword) {
      alert("Passwords do not match!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: form.fullname,
      email: form.email,
      username: form.username,
      password: form.password,
      phone: form.phone,
      dob: form.dob,
      profilepicture: form.profilepicture ? form.profilepicture.name : null,
    };

    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));

    alert("User registered successfully!");
    navigate('/User-login');
  };

  return (
    <div className="box1">
      <form onSubmit={handlesubmit}>
        <h2>User Registration</h2>

        <label>
          <p>Full Name</p>
          <input type="text" name="fullname" value={form.fullname} onChange={handlechange} required />
        </label>

        <label>
          <p>Email Address</p>
          <input type="email" name="email" value={form.email} onChange={handlechange} required />
        </label>

        <label>
          <p>Username</p>
          <input type="text" name="username" value={form.username} onChange={handlechange} required />
        </label>

        <label>
          <p>Password</p>
          <input type="password" name="password" value={form.password} onChange={handlechange} required />
        </label>

        <label>
          <p>Confirm Password</p>
          <input type="password" name="confirmpassword" value={form.confirmpassword} onChange={handlechange} required />
        </label>

        <label>
          <p>Profile Picture</p>
          <input type="file" name="profilepicture" onChange={handlechange} />
        </label>

        <label>
          <p>Phone Number</p>
          <input type="tel" name="phone" value={form.phone} onChange={handlechange} />
        </label>

        <label>
          <p>Date of Birth</p>
          <input type="date" name="dob" value={form.dob} onChange={handlechange} />
        </label>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Userregistration;
