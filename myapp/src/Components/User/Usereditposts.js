import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../Assets/Styles/Usereditposts.css';

function Usereditposts() {
  const location = useLocation();
  const navigate = useNavigate();
  const post = location.state?.post;

  const [editedPost, setEditedPost] = useState({
    title: '',
    category: '',
    content: '',
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (post) {
      setEditedPost({
        title: post.title,
        category: post.category,
        content: post.content,
      });
    } else {
      navigate('/user-mypost'); // Go back if no post is passed
    }
  }, [post, navigate]);

  const handleChange = (e) => {
    setEditedPost({ ...editedPost, [e.target.name]: e.target.value });
    setError('');
  };

  const handleUpdate = () => {
    const { title, category, content } = editedPost;

    if (!title.trim() || !category.trim() || !content.trim()) {
      setError('Please fill in all fields');
      return;
    }

    const updatedPost = {
      ...post,
      ...editedPost,
      // Keep original status (approved or pending)
    };

    const key = post.status === 'approved' ? 'blogs' : 'pendingPosts';
    const list = JSON.parse(localStorage.getItem(key)) || [];

    const updatedList = list.map((p) =>
      p.id === post.id ? updatedPost : p
    );

    localStorage.setItem(key, JSON.stringify(updatedList));

    alert('Edit successful');
    navigate('/user-mypost');
  };

  return (
  <div className="edit-post-form">
    <h2>Edit Blog Post</h2>

    {error && <p className="error">{error}</p>}

    {post.status === "pending" ? (
      <p className="warning">⚠️ This post is waiting for admin approval and cannot be edited.</p>
    ) : (
      <>
        <input
          name="title"
          value={editedPost.title}
          onChange={handleChange}
          placeholder="Title"
        />
        <input
          name="category"
          value={editedPost.category}
          onChange={handleChange}
          placeholder="Category"
        />
        <textarea
          name="content"
          value={editedPost.content}
          onChange={handleChange}
          placeholder="Content"
          rows={6}
        />

        <button onClick={handleUpdate}>Update</button>
      </>
    )}

    <button onClick={() => navigate('/user-mypost')} className="cancel-btn">
      Back
    </button>
  </div>
);

}

export default Usereditposts;
