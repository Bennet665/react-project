// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// MONGODB CONNECTION
// ===============================
mongoose
  .connect("mongodb://127.0.0.1:27017/blogapp")
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log("MongoDB connection error ❌", err));

// ===============================
// POST SCHEMA & MODEL
// ===============================
const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  createdAt: { type: Date, default: Date.now },
});

const Post = mongoose.model("Post", PostSchema);

// ===============================
// USER: ADD POST
// ===============================
app.post("/api/posts", async (req, res) => {
  try {
    const { title, category, content, author } = req.body;

    if (!title || !category || !content || !author) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newPost = new Post({ title, category, content, author, status: "pending" });
    await newPost.save();

    res.status(201).json({ message: "Post submitted for approval ✅", post: newPost });
  } catch (error) {
    console.error("POST /api/posts ERROR:", error); // ✅ Log full error
    res.status(500).json({ message: "Server error" });
  }
});


// ===============================
// USER: VIEW APPROVED POSTS
// ===============================
app.get("/api/posts/approved", async (req, res) => {
  try {
    const posts = await Post.find({ status: "approved" }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching approved posts" });
  }
});

// ===============================
// ADMIN: VIEW PENDING POSTS
// ===============================
app.get("/api/posts/pending", async (req, res) => {
  try {
    const posts = await Post.find({ status: "pending" }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching pending posts" });
  }
});

// ===============================
// ADMIN: APPROVE POST
// ===============================
app.put("/api/posts/approve/:id", async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json({ message: "Post approved ✅", post });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error approving post" });
  }
});

// ===============================
// ADMIN: REJECT POST
// ===============================
app.put("/api/posts/reject/:id", async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json({ message: "Post rejected ❌", post });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error rejecting post" });
  }
});

// ===============================
// ADMIN / USER: DELETE POST (OPTIONAL)
// ===============================
app.delete("/api/posts/:id", async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json({ message: "Post deleted ✅" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error deleting post" });
  }
});
app.get("/api/posts", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching posts" });
  }
});

// ===============================
// SERVER START
// ===============================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
