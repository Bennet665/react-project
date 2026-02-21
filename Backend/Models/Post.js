const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: String,
  category: String,
  content: String,
  image: String,
  author: String,
  status: {
    type: String,
    default: "pending",
  },
});

module.exports = mongoose.model("Post", postSchema);
