import React, { useState, useEffect } from "react";
import axios from "axios";
import Usernavbar from "./Usernavbar";
import "../Assets/Styles/Useraddposts.css";

// Toast imports
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Userfooter from "./Userfooter";

function Useraddposts() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Get logged-in user
  useEffect(() => {
    const userData = localStorage.getItem("loggedInUser");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!user) {
      toast.error("Please login first ❌");
      return;
    }

    if (!title || !category || !content) {
      toast.warning("Fill all fields ⚠");
      return;
    }

    const postData = {
      title,
      category,
      content,
      author: user.email,
    };

    try {
      setLoading(true);

      toast.info("Please wait...");

      const response = await axios.post(
        "http://localhost:5000/api/posts",
        postData
      );

      console.log("Server Response:", response.data);

      toast.success("Post submitted for admin approval ✅");

      // Reset form
      setTitle("");
      setCategory("");
      setContent("");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Usernavbar />

      {/* Toast Container */}
      <ToastContainer />

      <div className="useraddposts-container">
        <h2>Add New Blog</h2>

        <form onSubmit={handleSubmit} className="useraddposts-form">
          <input
            type="text"
            placeholder="Enter Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <textarea
            placeholder="Write Blog Content..."
            value={content}
            rows="6"
            onChange={(e) => setContent(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit For Approval"}
          </button>
        </form>
      </div>
      <Userfooter/>
    </div>
  );
}

export default Useraddposts;