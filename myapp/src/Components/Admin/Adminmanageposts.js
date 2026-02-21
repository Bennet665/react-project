import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Assets/Styles/Adminmanageposts.css";

function Adminmanageposts() {

  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

  // ============================
  // FETCH POSTS FROM BACKEND
  // ============================

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/posts");
      setBlogs(response.data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  // ============================
  // DELETE POST
  // ============================

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {

      try {
        await axios.delete(`http://localhost:5000/api/posts/${id}`);
        fetchBlogs(); // Refresh table
      } catch (error) {
        console.log("Delete Error:", error);
      }

    }
  };

  // ============================
  // NAVIGATION
  // ============================

  const handleEdit = (blog) => {
    navigate("/Admin-editposts", { state: { blog } });
  };

  const handleView = (blog) => {
    navigate("/Admin-singlepost", { state: { blog } });
  };

  // ============================
  // UI
  // ============================

  return (
    <div className="admin-table-container">

      <h2 className="admin-table-title">Manage Posts</h2>

      <table className="admin-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Content</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {blogs.map((blog) => (
            <tr key={blog._id}>

              <td>{blog._id.slice(0, 6)}</td>
              <td>{blog.title}</td>
              <td>{blog.category}</td>
              <td>{blog.content.substring(0, 40)}...</td>

              <td>
                <button
                  className="admin-btn view"
                  onClick={() => handleView(blog)}
                >
                  View
                </button>

                <button
                  className="admin-btn edit"
                  onClick={() => handleEdit(blog)}
                >
                  Edit
                </button>

                <button
                  className="admin-btn delete"
                  onClick={() => handleDelete(blog._id)}
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Adminmanageposts;
