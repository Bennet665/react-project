import React from 'react'
import { useLocation, useNavigate } from "react-router-dom";

function Adminsingleblog() {
  const location = useLocation();
  const navigate = useNavigate();

  const blog = location.state?.blog;

  if (!blog) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          Blog not found. Please go back and select a blog.
        </div>
        <button className="btn btn-secondary mt-3" onClick={() => navigate("/admin-viewallblogs")}>
          Back to All Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-body">
          <h2>{blog.title}</h2>
          <h6 className="text-muted">{blog.category}</h6>
          <p>{blog.content}</p>
          <p className={`fw-bold ${blog.status === "Approved" ? "text-success" : "text-warning"}`}>
            {blog.status}
          </p>
          <button
            className="btn btn-secondary mt-3"
            onClick={() => navigate("/Admin-manageposts")}
          >
            Back to All Blogs
          </button>
        </div>
      </div>
    </div>
  );
}

export default Adminsingleblog