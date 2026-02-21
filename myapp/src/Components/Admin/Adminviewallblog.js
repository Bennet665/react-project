import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../Assets/Styles/Adminviewallblog.css'

function Adminviewallblog() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const allBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const visibleBlogs = allBlogs.filter((blog) => blog.status !== "rejected");
    setBlogs(visibleBlogs);
  }, []);

  return (
    <div>
    <div className="userviewallblog-container">
      <h2 className="userviewallblog-heading">All Blog Posts</h2>
      {blogs.length === 0 ? (
        <p className="userviewallblog-empty">No blog posts available.</p>
      ) : (
        <div className="userviewallblog-grid">
          {blogs.map((blog) => (
            <div className="userviewallblog-card" key={blog.id}>
              <h5>{blog.title}</h5>
              <h6>{blog.category}</h6>
              <p>
                {blog.content.length > 100
                  ? blog.content.slice(0, 100) + "..."
                  : blog.content}
              </p>
              <button
                onClick={() =>
                  navigate("/Admin-singlepost", { state: { blog } })
                }
              >
                View Blog
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  );
}

export default Adminviewallblog