const express = require('express');
const { createPost } = require('../controllers/post.controller');
const { addComment } = require('../controllers/comment.controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, createPost);
router.post('/:postId/comments', protect, addComment);

module.exports = router;
