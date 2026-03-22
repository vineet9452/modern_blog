const User = require('../models/User');

// @desc    Follow/Unfollow user
// @route   PUT /users/:id/follow
// @access  Private
exports.followUser = async (req, res) => {
    try {
        if (req.user.id === req.params.id) {
            return res.status(400).json({ message: 'You cannot follow yourself' });
        }

        const userToFollow = await User.findById(req.params.id);
        const currentUser = await User.findById(req.user.id);

        if (!userToFollow || !currentUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (userToFollow.followers.includes(req.user.id)) {
            // Unfollow
            const removeFollowerIdx = userToFollow.followers.indexOf(req.user.id);
            userToFollow.followers.splice(removeFollowerIdx, 1);

            const removeFollowingIdx = currentUser.following.indexOf(req.params.id);
            currentUser.following.splice(removeFollowingIdx, 1);

            await userToFollow.save();
            await currentUser.save();

            res.status(200).json({ message: 'User unfollowed' });
        } else {
            // Follow
            userToFollow.followers.push(req.user.id);
            currentUser.following.push(req.params.id);

            await userToFollow.save();
            await currentUser.save();

            res.status(200).json({ message: 'User followed' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get User Profile (Public)
// @route   GET /users/:id
// @access  Public
exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('-password')
            .populate('followers', 'username profile')
            .populate('following', 'username profile');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
