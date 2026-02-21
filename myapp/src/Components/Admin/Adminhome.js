import React, { useEffect, useState } from "react";
import Admindashboard from "./Admindashboard";

function AdminHome() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalPosts, setTotalPosts] = useState(0);
  const [pendingPosts, setPendingPosts] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem("blogs")) {
    localStorage.setItem("blogs", JSON.stringify([
      { id: 1, title: "Test Blog", content: "Lorem", category: "Tech", status: "pending" },
      { id: 2, title: "Live Blog", content: "Ipsum", category: "News", status: "approved" }
    ]));
  }
    // Load users
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setTotalUsers(storedUsers.length);

    // Load blogs
    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    setTotalPosts(storedBlogs.length);

    // Count pending blogs
    const pending = storedBlogs.filter(blog => blog.status === "pending");
    setPendingPosts(pending.length);

    // Debug logs
    console.log("Users:", storedUsers);
    console.log("Blogs:", storedBlogs);
    console.log("Pending Posts:", pending);
  }, []);

  return (
    <Admindashboard
      totalUsers={totalUsers}
      totalPosts={totalPosts}
      pendingPosts={pendingPosts}
    />
  );
}

export default AdminHome;

