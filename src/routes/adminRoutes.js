const express = require('express');
const router = express.Router();
const { getAdminStats, getAllUsers, updatePostStatus } = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { deletePost } = require('../controllers/postController');

// All routes are protected and admin only
router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.put('/posts/:id/status', updatePostStatus);
router.delete('/posts/:id', deletePost); // Reuse existing delete controller

module.exports = router;
