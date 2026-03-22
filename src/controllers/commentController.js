const Comment = require('../models/Comment');
const Post = require('../models/Post');

// @desc    Get comments for a post
// @route   GET /posts/:postId/comments
// @access  Public
exports.getComments = async (req, res) => {
    try {
        const comments = await Comment.find({ post: req.params.postId })
            .populate('author', 'username profile')
            .sort('-createdAt');

        res.status(200).json({
            success: true,
            count: comments.length,
            data: comments
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Add comment to a post
// @route   POST /posts/:postId/comments
// @access  Private
exports.addComment = async (req, res) => {
    try {
        req.body.post = req.params.postId;
        req.body.author = req.user.id;

        const post = await Post.findById(req.params.postId);
        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        const comment = await Comment.create(req.body);

        // Populate author details to return immediately
        await comment.populate('author', 'username profile');

        res.status(201).json({
            success: true,
            data: comment
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Delete comment
// @route   DELETE /comments/:id
// @access  Private (Author/Admin)
exports.deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({ success: false, error: 'Comment not found' });
        }

        // Check ownership or admin
        if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized to delete this comment' });
        }

        await comment.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
