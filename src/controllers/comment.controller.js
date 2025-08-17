const Comment = require('../models/Comment');
const Post = require('../models/Post');

// POST /api/v1/posts/:postId/comments  (Protected)
async function addComment(req, res) {
  try {
    const { postId } = req.params;
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = await Comment.create({
      text,
      post: postId,
      user: req.user._id,
    });

    res.status(201).json({ message: 'Comment added', comment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { addComment };
