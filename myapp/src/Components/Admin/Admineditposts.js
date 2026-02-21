import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import '../Assets/Styles/Admineditposts.css'

function AdminEditPost() {
  const location = useLocation();
  const navigate = useNavigate();
  const { blog } = location.state || {};

  const [formData, setFormData] = useState({
    id: "",
    title: "",
    category: "",
    content: "",
  });

  useEffect(() => {
    if (blog) {
      setFormData(blog);
    } else {
      navigate("/admin-manageposts");
    }
  }, [blog, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const updatedBlogs = storedBlogs.map((b) =>
      b.id === formData.id ? formData : b
    );
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));

  
    navigate("/admin-manageposts");
  };

  return (
    <div className="admin-edit-container">
      <h2>Edit Blog Post</h2>
      <form onSubmit={handleSubmit} className="admin-edit-form">
        <label>
          Title:
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Category:
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Content:
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="admin-btn save">Save</button>
        <button
          type="button"
          className="admin-btn cancel"
          onClick={() => navigate("/admin-manageposts")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default AdminEditPost;
