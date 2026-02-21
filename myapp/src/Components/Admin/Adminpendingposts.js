import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminPendingPosts() {
  const [pendingPosts, setPendingPosts] = useState([]);

  // Fetch pending posts
  const fetchPendingPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts/pending");
      setPendingPosts(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load pending posts ❌");
    }
  };

  useEffect(() => {
    fetchPendingPosts();
  }, []);

  const approvePost = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/posts/approve/${id}`);
      setPendingPosts(pendingPosts.filter((p) => p._id !== id));
    } catch (err) {
      console.log(err);
      alert("Approval failed ❌");
    }
  };

  const rejectPost = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/posts/reject/${id}`);
      setPendingPosts(pendingPosts.filter((p) => p._id !== id));
    } catch (err) {
      console.log(err);
      alert("Rejection failed ❌");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Pending Blog Posts</h2>
      {pendingPosts.length === 0 ? (
        <p>No pending posts.</p>
      ) : (
        pendingPosts.map((post) => (
          <div className="card mb-3" key={post._id}>
            <div className="card-body">
              <h5 className="card-title">{post.title}</h5>
              <h6 className="card-subtitle mb-2 text-muted">{post.category}</h6>
              <p className="card-text">{post.content}</p>
              <button className="btn btn-success me-2" onClick={() => approvePost(post._id)}>
                Approve
              </button>
              <button className="btn btn-danger" onClick={() => rejectPost(post._id)}>
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminPendingPosts;
