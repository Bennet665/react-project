const express = require("express");
const router = express.Router();
const Post = require("./Models/Post");
const multer = require("multer");
const path = require("path");

// IMAGE STORAGE CONFIG
const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }

});


const upload = multer({ storage });


// CREATE POST WITH IMAGE
router.post("/", upload.single("image"), async (req, res) => {

  try {

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const newPost = new Post({
      title: req.body.title,
      category: req.body.category,
      content: req.body.content,
      author: req.body.author,
      image: req.file ? req.file.filename : ""
    });

    await newPost.save();

    res.status(201).json({ message: "Post Added Successfully" });

  } catch (error) {

    console.log("UPLOAD ERROR:", error);
    res.status(500).json({ error: "Post upload failed" });

  }

});




// GET ALL POSTS
router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});


// DELETE POST
router.delete("/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted Successfully" });
});


// UPDATE STATUS
router.put("/:id", async (req, res) => {
  const updated = await Post.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(updated);
});

module.exports = router;
