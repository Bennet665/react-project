import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../Assets/Styles/Userviewallblog.css';
import Usernavbar from "./Usernavbar";
import Userfooter from "./Userfooter";

function Userviewallblog({ showNavbar = true }) {

  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);


// =====================
// FETCH BLOGS
// =====================

  const fetchBlogs = async () => {

    try {

      const res = await axios.get("http://localhost:5000/api/posts");

      // if you use admin approval later
      // filter approved posts only

      const approvedBlogs = res.data.filter(
        blog => blog.status === "approved" || !blog.status
      );

      setBlogs(approvedBlogs);

    } catch (error) {
      console.log(error);
      alert("Failed to load blogs ❌");
    }

  };


// =====================
// UI
// =====================

  return (

    <div>

      {showNavbar && <Usernavbar />}

      <div className="userviewallblog-container">

        <h2 className="userviewallblog-heading">All Blog Posts</h2>

        {blogs.length === 0 ? (

          <p className="userviewallblog-empty">No blog posts available.</p>

        ) : (

          <div className="userviewallblog-grid">

            {blogs.map((blog) => (

              <div
                className="userviewallblog-card"
                key={blog._id}
              >

                <h5>{blog.title}</h5>
                <h6>{blog.category}</h6>

                <p>
                  {blog.content.length > 100
                    ? blog.content.slice(0, 100) + "..."
                    : blog.content}
                </p>

                <button
                  onClick={() =>
                    navigate("/user-singlepost", { state: { blog } })
                  }
                >
                  View Blog
                </button>

              </div>

            ))}

          </div>

        )}

      </div>
<Userfooter/>
    </div>

  );
}

export default Userviewallblog;
