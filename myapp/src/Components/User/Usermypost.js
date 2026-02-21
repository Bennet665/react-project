import React, { useEffect, useState } from "react";
import axios from "axios";
import Usernavbar from "./Usernavbar";
import { useNavigate } from "react-router-dom";
import "../Assets/Styles/Usermypost.css";
import Userfooter from "./Userfooter";

function Usermypost() {
  const [userPosts, setUserPosts] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const userObj = JSON.parse(loggedInUser);
      setUser(userObj);
      fetchUserPosts(userObj.email);
    }
  }, []);

  const fetchUserPosts = async (email) => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts"); // all posts
      const filtered = res.data.filter((post) => post.author === email);
      setUserPosts(filtered);
    } catch (err) {
      console.log(err);
      alert("Failed to load posts ❌");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`);
      alert("Post deleted ✅");
      fetchUserPosts(user.email);
    } catch (err) {
      console.log(err);
      alert("Delete failed ❌");
    }
  };

  const handleEdit = (post) => {
    navigate("/user-editposts", { state: { post } });
  };

  return (
    <div>
      <Usernavbar />
      <div className="usermypost-container">
        <h2>My Submitted Posts</h2>
        {userPosts.length === 0 ? (
          <p>No posts submitted yet.</p>
        ) : (
          userPosts.map((post) => (
            <div key={post._id} className="usermypost-card">
              <h3>{post.title}</h3>
              <p>
                <b>Category:</b> {post.category}
              </p>
              <p>
                <b>Status:</b> {post.status}
              </p>
              <p>{post.content}</p>
              <button onClick={() => handleEdit(post)} className="edit-btn">
                Edit
              </button>
              <button onClick={() => handleDelete(post._id)} className="delete-btn">
                Delete
              </button>
            </div>
          ))
        )}
      </div>
      <Userfooter/>
    </div>
  );
}

export default Usermypost;
