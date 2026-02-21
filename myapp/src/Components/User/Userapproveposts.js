import React from 'react'

function Userapproveposts() {
    const approvePost = (postId) => {
  const pending = JSON.parse(localStorage.getItem("pendingPosts")) || [];
  const approved = JSON.parse(localStorage.getItem("approvedPosts")) || [];

  const postToApprove = pending.find(p => p.id === postId);
  if (!postToApprove) return;

  postToApprove.status = "approved";
  localStorage.setItem("approvedPosts", JSON.stringify([...approved, postToApprove]));
  localStorage.setItem("pendingPosts", JSON.stringify(pending.filter(p => p.id !== postId)));
};
  return (
    <div>Userapproveposts</div>
  )
}

export default Userapproveposts