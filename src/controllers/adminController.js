const User = require('../models/User');
const Post = require('../models/Post');

// @desc    Get Admin Dashboard Stats
// @route   GET /admin/stats
// @access  Private (Admin)
exports.getAdminStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalPosts = await Post.countDocuments();
        const publishedPosts = await Post.countDocuments({ status: 'published' });
        const pendingPosts = await Post.countDocuments({ status: 'pending' });

        // Aggregation for Top Authors (Reputation Score)
        // Score = (Posts * 10) + (Likes * 2) + (Views / 10)
        // Note: This is an approximation as we need to aggregate over posts per author

        const topAuthors = await Post.aggregate([
            { $match: { status: 'published' } },
            {
                $group: {
                    _id: "$author",
                    postCount: { $sum: 1 },
                    totalViews: { $sum: "$views" },
                    totalLikes: { $sum: { $size: "$likes" } }
                }
            },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'authorInfo'
                }
            },
            { $unwind: "$authorInfo" },
            {
                $project: {
                    username: "$authorInfo.username",
                    profile: "$authorInfo.profile",
                    postCount: 1,
                    totalViews: 1,
                    totalLikes: 1,
                    reputation: {
                        $add: [
                            { $multiply: ["$postCount", 10] },
                            { $multiply: ["$totalLikes", 2] },
                            { $divide: ["$totalViews", 10] }
                        ]
                    }
                }
            },
            { $sort: { reputation: -1 } },
            { $limit: 10 }
        ]);

        res.status(200).json({
            success: true,
            data: {
                counts: {
                    totalUsers,
                    totalPosts,
                    publishedPosts,
                    pendingPosts
                },
                topAuthors
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get all users
// @route   GET /admin/users
// @access  Private (Admin)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort('-createdAt');
        res.json({ success: true, count: users.length, data: users });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Approve or Reject Post
// @route   PUT /admin/posts/:id/status
// @access  Private (Admin)
exports.updatePostStatus = async (req, res) => {
    try {
        const { status } = req.body; // 'published' or 'rejected'

        if (!['published', 'rejected'].includes(status)) {
            return res.status(400).json({ success: false, error: 'Invalid status' });
        }

        const post = await Post.findByIdAndUpdate(req.params.id, { status }, { new: true });

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        res.status(200).json({ success: true, data: post });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
