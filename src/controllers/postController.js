const Post = require('../models/Post');
const fs = require('fs');
const path = require('path');

// @desc    Get all posts (with search & filtering)
// @route   GET /posts
// @access  Public
exports.getPosts = async (req, res) => {
    try {
        let query;
        const reqQuery = { ...req.query };

        // Fields to exclude
        const removeFields = ['select', 'sort', 'page', 'limit', 'search'];
        removeFields.forEach(param => delete reqQuery[param]);

        // Create query string
        let queryStr = JSON.stringify(reqQuery);

        // Search Logic
        let searchCriteria = {};
        if (req.query.search) {
            searchCriteria = {
                $or: [
                    { title: { $regex: req.query.search, $options: 'i' } },
                    { content: { $regex: req.query.search, $options: 'i' } }
                ]
            };
        }

        // Merge filters
        const finalQuery = { ...JSON.parse(queryStr), ...searchCriteria, status: 'published' };


        // Execution
        query = Post.find(finalQuery).populate('author', 'username profile');

        // Sort
        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt');
        }

        const posts = await query;

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get single post
// @route   GET /posts/:slug
// @access  Public
exports.getPost = async (req, res) => {
    try {
        const post = await Post.findOne({ slug: req.params.slug }).populate('author', 'username profile');

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        // Increment views
        post.views += 1;
        await post.save();

        res.status(200).json({ success: true, data: post });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Create new post
// @route   POST /posts
// @access  Private (Author/Admin)
exports.createPost = async (req, res) => {
    try {
        // Add user to body
        req.body.author = req.user.id;

        // Process images if any
        if (req.files) {
            req.body.images = req.files.map(file => `/uploads/${file.filename}`);
        }

        const post = await Post.create(req.body);

        res.status(201).json({
            success: true,
            data: post
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Update post
// @route   PUT /posts/:id
// @access  Private (Author/Admin)
exports.updatePost = async (req, res) => {
    try {
        let post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        // Make sure user is post owner or admin
        if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to update this post' });
        }

        post = await Post.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: post });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Delete post
// @route   DELETE /posts/:id
// @access  Private (Author/Admin)
exports.deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to delete this post' });
        }

        await post.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Like/Unlike post
// @route   PUT /posts/:id/like
// @access  Private
exports.likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        // Check if post has already been liked
        if (post.likes.includes(req.user.id)) {
            // Unlike
            const index = post.likes.indexOf(req.user.id);
            post.likes.splice(index, 1);
        } else {
            // Like
            post.likes.push(req.user.id);
        }

        await post.save();

        res.status(200).json({ success: true, data: post.likes });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Save/Unsave post
// @route   PUT /posts/:id/save
// @access  Private
exports.savePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        const user = await require('../models/User').findById(req.user.id);

        if (user.savedPosts.includes(req.params.id)) {
            // Unsave
            const index = user.savedPosts.indexOf(req.params.id);
            user.savedPosts.splice(index, 1);
        } else {
            // Save
            user.savedPosts.push(req.params.id);
        }

        await user.save();

        res.status(200).json({ success: true, data: user.savedPosts });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Get current author's posts
// @route   GET /posts/author/my-posts
// @access  Private (Author)
exports.getMyPosts = async (req, res) => {
    try {
        const posts = await Post.find({ author: req.user.id }).sort('-createdAt');

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get trending posts (by views or likes)
// @route   GET /posts/trending
// @access  Public
exports.getTrending = async (req, res) => {
    try {
        const posts = await Post.aggregate([
            { $match: { status: 'published' } },
            {
                $project: {
                    title: 1,
                    slug: 1,
                    images: 1,
                    author: 1,
                    createdAt: 1,
                    views: 1,
                    likesCount: { $size: "$likes" },
                    categories: 1
                }
            },
            { $sort: { views: -1, likesCount: -1 } },
            { $limit: 5 }
        ]);

        await Post.populate(posts, { path: 'author', select: 'username profile' });

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
