const Post = require('../models/Post');

// POST /api/v1/posts  (Protected)
async function createPost(req, res) {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }
    const post = await Post.create({
      title,
      content,
      user: req.user._id,
    });
    res.status(201).json({ message: 'Post created', post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { createPost };
